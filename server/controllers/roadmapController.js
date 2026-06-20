import asyncHandler from 'express-async-handler';
import Roadmap from '../models/roadmapModel.js';
import RoadmapStep from '../models/roadmapStepModel.js';
import User from '../models/userModel.js';
import getGroqClient, { getGroqModel } from '../utils/groqClient.js';
import { parseAiJson, requiredString, stringArray } from '../utils/aiJson.js';

const createTraceId = () =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

const roadmapLog = (traceId, message, meta = {}) => {
  console.log(`[roadmap:${traceId}] ${message}`, meta);
};

const requireBodyFields = (body, fields) => {
  const missingFields = fields.filter(
    (field) => typeof body[field] !== 'string' || !body[field].trim()
  );

  if (missingFields.length) {
    const error = new Error(`Missing required fields: ${missingFields.join(', ')}`);
    error.statusCode = 400;
    throw error;
  }

  return fields.reduce((result, field) => {
    result[field] = body[field].trim();
    return result;
  }, {});
};

const normalizeRoadmapSteps = (payload) => {
  const steps = Array.isArray(payload) ? payload : payload?.steps;

  if (!Array.isArray(steps)) {
    throw new Error('AI response did not include a steps array');
  }

  if (steps.length !== 8) {
    throw new Error(`AI response returned ${steps.length} roadmap steps instead of 8`);
  }

  return steps.map((step, index) => ({
    title: requiredString(step.title, `steps[${index}].title`),
    description: requiredString(step.description, `steps[${index}].description`),
    duration: requiredString(step.duration, `steps[${index}].duration`),
    resources: stringArray(step.resources).slice(0, 5),
    quizTopic: requiredString(step.quizTopic, `steps[${index}].quizTopic`),
  }));
};

const normalizeQuizQuestions = (payload) => {
  const questions = Array.isArray(payload) ? payload : payload?.questions;

  if (!Array.isArray(questions)) {
    throw new Error('AI response did not include a questions array');
  }

  return questions.slice(0, 3).map((question, index) => ({
    question: requiredString(question.question, `questions[${index}].question`),
    options: stringArray(question.options).slice(0, 4),
    correctAnswer: requiredString(question.correctAnswer, `questions[${index}].correctAnswer`),
  }));
};

// @desc    Generate a new roadmap
// @route   POST /api/roadmap/generate
// @access  Private
const generateRoadmap = asyncHandler(async (req, res) => {
  const traceId = createTraceId();

  try {
    const { goal, level, hoursPerWeek } = requireBodyFields(req.body, [
      'goal',
      'level',
      'hoursPerWeek',
    ]);
    const userId = req.user._id;
    const model = getGroqModel('roadmap');

    roadmapLog(traceId, 'request received', {
      userId: userId.toString(),
      goal,
      level,
      hoursPerWeek,
      model,
    });

    const prompt = `
Create a detailed learning roadmap for this learner:
- Goal: ${goal}
- Skill level: ${level}
- Weekly study time: ${hoursPerWeek}

Return only a valid JSON object with this exact shape:
{
  "steps": [
    {
      "title": "concise step title",
      "description": "brief overview of what the step covers",
      "duration": "estimated completion time",
      "resources": ["2-3 useful online resources"],
      "quizTopic": "specific quiz topic for this step"
    }
  ]
}

Rules:
- Generate exactly 8 steps.
- Make every step practical and ordered from foundational to advanced.
- Do not include markdown, comments, or text outside the JSON object.
`;

    roadmapLog(traceId, 'calling groq');
    const completion = await getGroqClient().chat.completions.create({
      model,
      temperature: 0.4,
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content:
            'You are SkillPath AI. You produce concise, valid JSON for learning roadmap APIs.',
        },
        { role: 'user', content: prompt },
      ],
    });

    const content = completion.choices?.[0]?.message?.content;
    roadmapLog(traceId, 'groq response received', {
      responseLength: content?.length || 0,
    });

    const generatedSteps = normalizeRoadmapSteps(
      parseAiJson(content, 'Roadmap generation response')
    );

    roadmapLog(traceId, 'roadmap JSON parsed', {
      stepCount: generatedSteps.length,
    });

    const previousRoadmaps = await Roadmap.find({ userId }).select('_id');
    if (previousRoadmaps.length) {
      const previousRoadmapIds = previousRoadmaps.map((roadmap) => roadmap._id);
      await RoadmapStep.deleteMany({ roadmapId: { $in: previousRoadmapIds } });
      await Roadmap.deleteMany({ userId });
      roadmapLog(traceId, 'removed previous roadmap data', {
        roadmapCount: previousRoadmaps.length,
      });
    }

    const savedRoadmap = await Roadmap.create({
      userId,
      goal,
      level,
      hoursPerWeek,
    });

    const createdSteps = await RoadmapStep.insertMany(
      generatedSteps.map((step) => ({
        ...step,
        roadmapId: savedRoadmap._id,
      }))
    );

    savedRoadmap.steps = createdSteps.map((step) => step._id);
    await savedRoadmap.save();

    const populatedRoadmap = await Roadmap.findById(savedRoadmap._id).populate('steps');

    roadmapLog(traceId, 'roadmap saved', {
      roadmapId: savedRoadmap._id.toString(),
      stepCount: createdSteps.length,
    });

    res.status(201).json(populatedRoadmap);
  } catch (error) {
    const statusCode = error.statusCode || 500;
    console.error(`[roadmap:${traceId}] generation failed`, {
      message: error.message,
      stack: error.stack,
    });

    res.status(statusCode).json({
      message:
        statusCode === 400 || error.message.includes('GROQ_API_KEY')
          ? error.message
          : 'Failed to generate roadmap',
    });
  }
});

// @desc    Get user's roadmap
// @route   GET /api/roadmap
// @access  Private
const getRoadmap = asyncHandler(async (req, res) => {
  const roadmap = await Roadmap.findOne({ userId: req.user._id })
    .sort({ createdAt: -1 })
    .populate('steps');

  if (roadmap) {
    res.json(roadmap);
  } else {
    res.status(404);
    throw new Error('Roadmap not found');
  }
});

// @desc    Get learning content for a step
// @route   POST /api/roadmap/learn
// @access  Private
const getLearningContent = asyncHandler(async (req, res) => {
  const { topic } = requireBodyFields(req.body, ['topic']);

  const prompt = `
Teach the topic: ${topic}.
Return the content in markdown with:
1. Introduction
2. Core concepts
3. Practical examples
4. Summary
`;

  try {
    const completion = await getGroqClient().chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: getGroqModel('chat'),
      temperature: 0.5,
    });
    const content = completion.choices?.[0]?.message?.content || '';
    res.json({ content });
  } catch (error) {
    console.error('Error generating learning content from Groq:', error);
    res.status(error.statusCode || 500).json({ message: 'Failed to generate learning content' });
  }
});

// @desc    Generate a quiz for a step
// @route   POST /api/roadmap/quiz
// @access  Private
const getQuiz = asyncHandler(async (req, res) => {
  const { topic } = requireBodyFields(req.body, ['topic']);

  const prompt = `
Generate 3 multiple-choice questions for this topic: ${topic}.

Return only a valid JSON object with this exact shape:
{
  "questions": [
    {
      "question": "question text",
      "options": ["A", "B", "C", "D"],
      "correctAnswer": "exactly one of the options"
    }
  ]
}
`;

  try {
    const completion = await getGroqClient().chat.completions.create({
      messages: [
        {
          role: 'system',
          content: 'You are a quiz API. Return only valid JSON.',
        },
        { role: 'user', content: prompt },
      ],
      model: getGroqModel('quiz'),
      response_format: { type: 'json_object' },
      temperature: 0.3,
    });

    const quizData = normalizeQuizQuestions(
      parseAiJson(completion.choices?.[0]?.message?.content, 'Quiz response')
    );
    res.json(quizData);
  } catch (error) {
    console.error('Error generating quiz from Groq:', error);
    res.status(error.statusCode || 500).json({ message: 'Failed to generate quiz' });
  }
});

// @desc    Complete a roadmap step
// @route   PUT /api/roadmap/complete
// @access  Private
const completeStep = asyncHandler(async (req, res) => {
  const { stepId } = req.body;

  if (!stepId) {
    res.status(400);
    throw new Error('stepId is required');
  }

  const step = await RoadmapStep.findById(stepId);

  if (!step) {
    res.status(404);
    throw new Error('Roadmap step not found');
  }

  const roadmap = await Roadmap.findOne({
    _id: step.roadmapId,
    userId: req.user._id,
  }).populate('steps');

  if (!roadmap) {
    res.status(404);
    throw new Error('Roadmap step not found');
  }

  step.completed = true;
  await step.save();

  const refreshedRoadmap = await Roadmap.findById(roadmap._id).populate('steps');
  const completedSteps = refreshedRoadmap.steps.filter((roadmapStep) => roadmapStep.completed)
    .length;
  refreshedRoadmap.progress = refreshedRoadmap.steps.length
    ? (completedSteps / refreshedRoadmap.steps.length) * 100
    : 0;

  const user = await User.findById(req.user._id);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (user.lastActive) {
    const lastActive = new Date(user.lastActive);
    lastActive.setHours(0, 0, 0, 0);
    const diffDays = Math.ceil((today - lastActive) / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      user.streak += 1;
    } else if (diffDays > 1) {
      user.streak = 1;
    }
  } else {
    user.streak = 1;
  }

  user.lastActive = today;

  await user.save();
  await refreshedRoadmap.save();

  res.json(refreshedRoadmap);
});

export { generateRoadmap, getRoadmap, getLearningContent, getQuiz, completeStep };

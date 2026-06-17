import asyncHandler from 'express-async-handler';
import Roadmap from '../models/roadmapModel.js';
import RoadmapStep from '../models/roadmapStepModel.js';
import Groq from 'groq-sdk';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// @desc    Generate a new roadmap
// @route   POST /api/roadmap/generate
// @access  Private
const generateRoadmap = asyncHandler(async (req, res) => {
    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// @desc    Generate a new roadmap
// @route   POST /api/roadmap/generate
// @access  Private
const generateRoadmap = asyncHandler(async (req, res) => {
  const { goal, level, hoursPerWeek } = req.body;
  const userId = req.user._id;

  const prompt = `
    Create a detailed learning roadmap for a user with the following preferences:
    - Goal: ${goal}
    - Skill Level: ${level}
    - Weekly Study Time: ${hoursPerWeek}

    Generate exactly 8 roadmap steps.
    For each step, provide:
    - title: A concise title for the step.
    - description: A brief overview of what the step covers.
    - duration: An estimated time to complete the step (e.g., "1 week", "10 hours").
    - resources: An array of 2-3 recommended online resources (articles, videos, courses).
    - quizTopic: A specific topic for a quiz to test knowledge on this step.

    Return the response as a valid JSON array of 8 step objects. Do not include any text outside of the JSON array.
    Example format:
    [
      {
        "title": "Step 1 Title",
        "description": "...",
        "duration": "...",
        "resources": ["http://..."],
        "quizTopic": "..."
      },
      ...
    ]
  `;

  try {
    const completion = await groq.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'llama3-70b-8192',
      temperature: 0.7,
    });

    const content = completion.choices[0].message.content;
    // Find the start and end of the JSON array
    const startIndex = content.indexOf('[');
    const endIndex = content.lastIndexOf(']');
    const jsonString = content.substring(startIndex, endIndex + 1);
    
    const generatedSteps = JSON.parse(jsonString);

    const newRoadmap = new Roadmap({
      userId,
      goal,
      level,
      hoursPerWeek,
    });

    const savedRoadmap = await newRoadmap.save();

    const stepsToSave = generatedSteps.map(step => ({
        ...step,
        roadmapId: savedRoadmap._id
    }));

    const createdSteps = await RoadmapStep.insertMany(stepsToSave);
    savedRoadmap.steps = createdSteps.map(step => step._id);
    await savedRoadmap.save();


    res.status(201).json(savedRoadmap);
  } catch (error) {
    console.error('Error generating roadmap from Groq:', error);
    res.status(500).json({ message: 'Failed to generate roadmap' });
  }
});

// @desc    Get user's roadmap
// @route   GET /api/roadmap
// @access  Private
const getRoadmap = asyncHandler(async (req, res) => {
  const roadmap = await Roadmap.findOne({ userId: req.user._id }).populate('steps');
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
    const { topic } = req.body;
    const prompt = `
        Teach the topic: ${topic}.
        Return the content in a structured format with:
        1. Introduction: A brief introduction to the topic.
        2. Core Concepts: A detailed explanation of the main ideas and principles. Use bullet points or numbered lists for clarity.
        3. Practical Examples: Provide 1-2 simple code examples or real-world scenarios to illustrate the concepts.
        4. Summary: A concise summary of the key takeaways.
        
        Format the output as a single block of text using markdown for formatting.
    `;

    try {
        const completion = await groq.chat.completions.create({
            messages: [{ role: 'user', content: prompt }],
            model: 'llama3-8b-8192',
        });
        const content = completion.choices[0].message.content;
        res.json({ content });
    } catch (error) {
        console.error('Error generating learning content from Groq:', error);
        res.status(500).json({ message: 'Failed to generate learning content' });
    }
});

// @desc    Generate a quiz for a step
// @route   POST /api/roadmap/quiz
// @access  Private
const getQuiz = asyncHandler(async (req, res) => {
    const { topic } = req.body;
    const prompt = `
        Generate 3 multiple-choice questions for the topic: ${topic}.
        Return a valid JSON array of objects. Each object should have:
        - question: The question text.
        - options: An array of 4 strings (potential answers).
        - correctAnswer: The string of the correct answer from the options.
        
        Example format:
        [
            {
                "question": "What is ...?",
                "options": ["A", "B", "C", "D"],
                "correctAnswer": "A"
            },
            ...
        ]
    `;
    try {
        const completion = await groq.chat.completions.create({
            messages: [{ role: 'user', content: prompt }],
            model: 'llama3-8b-8192',
        });
        const content = completion.choices[0].message.content;
        const startIndex = content.indexOf('[');
        const endIndex = content.lastIndexOf(']');
        const jsonString = content.substring(startIndex, endIndex + 1);
        const quizData = JSON.parse(jsonString);
        res.json(quizData);
    } catch (error) {
        console.error('Error generating quiz from Groq:', error);
        res.status(500).json({ message: 'Failed to generate quiz' });
    }
});

// @desc    Complete a roadmap step
// @route   PUT /api/roadmap/complete
// @access  Private
const completeStep = asyncHandler(async (req, res) => {
    const { stepId } = req.body;
    const step = await RoadmapStep.findById(stepId);

    if (step) {
        step.completed = true;
        await step.save();

        const roadmap = await Roadmap.findById(step.roadmapId).populate('steps');
        const completedSteps = roadmap.steps.filter(s => s.completed).length;
        roadmap.progress = (completedSteps / roadmap.steps.length) * 100;
        
        // Streak logic
        const user = await User.findById(req.user._id);
        const today = new Date();
        today.setHours(0,0,0,0);
        
        if(user.lastActive) {
            const lastActive = new Date(user.lastActive);
            lastActive.setHours(0,0,0,0);
            const diffTime = today - lastActive;
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            if(diffDays === 1) {
                user.streak += 1;
            } else if (diffDays > 1) {
                user.streak = 1;
            }
        } else {
            user.streak = 1;
        }
        user.lastActive = today;

        await user.save();
        await roadmap.save();

        res.json(roadmap);
    } else {
        res.status(404);
        throw new Error('Roadmap step not found');
    }
});


export { generateRoadmap, getRoadmap, getLearningContent, getQuiz, completeStep };

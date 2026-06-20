import asyncHandler from 'express-async-handler';
import Project from '../models/projectModel.js';
import Roadmap from '../models/roadmapModel.js';
import getGroqClient, { getGroqModel } from '../utils/groqClient.js';
import { parseAiJson, requiredString, stringArray } from '../utils/aiJson.js';

const normalizeProjects = (payload) => {
  const projects = Array.isArray(payload) ? payload : payload?.projects;

  if (!Array.isArray(projects)) {
    throw new Error('AI response did not include a projects array');
  }

  return projects.slice(0, 3).map((project, index) => ({
    title: requiredString(project.title, `projects[${index}].title`),
    description: requiredString(project.description, `projects[${index}].description`),
    technologies: stringArray(project.technologies),
    estimatedTime: requiredString(project.estimatedTime, `projects[${index}].estimatedTime`),
  }));
};

// @desc    Generate project ideas
// @route   POST /api/projects/generate
// @access  Private
const generateProjects = asyncHandler(async (req, res) => {
  const { goal, level } = req.body;

  if (!goal || !level) {
    res.status(400);
    throw new Error('Goal and level are required');
  }

  const prompt = `
Generate 3 project ideas for a user with the following profile:
- Learning Goal: ${goal}
- Skill Level: ${level}

For each project, provide:
- title: A catchy and descriptive title.
- description: A short paragraph explaining the project.
- technologies: An array of key technologies to be used.
- estimatedTime: A rough estimate of the time to complete.

Return only a valid JSON object with this shape:
{
  "projects": [
    {
      "title": "project title",
      "description": "short project description",
      "technologies": ["technology"],
      "estimatedTime": "20-30 hours"
    }
  ]
}
`;

  try {
    const completion = await getGroqClient().chat.completions.create({
      messages: [
        { role: 'system', content: 'You are a project idea API. Return only valid JSON.' },
        { role: 'user', content: prompt },
      ],
      model: getGroqModel('project'),
      response_format: { type: 'json_object' },
      temperature: 0.5,
    });

    const generatedProjects = normalizeProjects(
      parseAiJson(completion.choices?.[0]?.message?.content, 'Project generation response')
    );

    res.status(200).json(generatedProjects);
  } catch (error) {
    console.error('Error generating projects from Groq:', error);
    res.status(error.statusCode || 500).json({ message: 'Failed to generate projects' });
  }
});

// @desc    Get projects based on user's roadmap
// @route   GET /api/projects
// @access  Private
const getProjects = asyncHandler(async (req, res) => {
  const roadmap = await Roadmap.findOne({ userId: req.user._id }).sort({ createdAt: -1 });
  if (!roadmap) {
    res.status(404);
    throw new Error('Roadmap not found');
  }

  const projects = await Project.find({ domain: roadmap.goal, level: roadmap.level });
  res.json(projects);
});

// @desc    Save a project
// @route   POST /api/projects/save
// @access  Private
const saveProject = asyncHandler(async (req, res) => {
  const { projectId } = req.body;
  const project = await Project.findById(projectId);

  if (project) {
    if (project.savedBy.includes(req.user._id)) {
      res.status(400);
      throw new Error('Project already saved');
    }
    project.savedBy.push(req.user._id);
    await project.save();
    res.json({ message: 'Project saved' });
  } else {
    res.status(404);
    throw new Error('Project not found');
  }
});

export { generateProjects, getProjects, saveProject };

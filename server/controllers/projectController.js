import asyncHandler from 'express-async-handler';
import Project from '../models/projectModel.js';
import Roadmap from '../models/roadmapModel.js';
import Groq from 'groq-sdk';



// @desc    Generate project ideas
// @route   POST /api/projects/generate
// @access  Private
const generateProjects = asyncHandler(async (req, res) => {
    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
  const { goal, level } = req.body;

  const prompt = `
    Generate 3 project ideas for a user with the following profile:
    - Learning Goal: ${goal}
    - Skill Level: ${level}

    For each project, provide:
    - title: A catchy and descriptive title.
    - description: A short paragraph explaining the project.
    - technologies: An array of key technologies to be used.
    - estimatedTime: A rough estimate of the time to complete (e.g., "20-30 hours").

    Return a valid JSON array of 3 project objects. Do not include any text outside of the JSON array.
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
    
    const generatedProjects = JSON.parse(jsonString);
    
    // Optionally save these to the database or just return them
    res.status(200).json(generatedProjects);

  } catch (error) {
    console.error('Error generating projects from Groq:', error);
    res.status(500).json({ message: 'Failed to generate projects' });
  }
});

// @desc    Get projects based on user's roadmap
// @route   GET /api/projects
// @access  Private
const getProjects = asyncHandler(async (req, res) => {
    const roadmap = await Roadmap.findOne({ userId: req.user._id });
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

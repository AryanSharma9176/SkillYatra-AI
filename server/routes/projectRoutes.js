import express from 'express';
const router = express.Router();
import {
  generateProjects,
  getProjects,
  saveProject,
} from '../controllers/projectController.js';
import { protect } from '../middleware/authMiddleware.js';

router.post('/generate', protect, generateProjects);
router.get('/', protect, getProjects);
router.post('/save', protect, saveProject);

export default router;

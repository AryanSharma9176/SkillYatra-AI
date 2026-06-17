import express from 'express';
const router = express.Router();
import {
  generateRoadmap,
  getRoadmap,
  getLearningContent,
  getQuiz,
  completeStep,
} from '../controllers/roadmapController.js';
import { protect } from '../middleware/authMiddleware.js';

router.post('/generate', protect, generateRoadmap);
router.get('/', protect, getRoadmap);
router.post('/learn', protect, getLearningContent);
router.post('/quiz', protect, getQuiz);
router.put('/complete', protect, completeStep);

export default router;

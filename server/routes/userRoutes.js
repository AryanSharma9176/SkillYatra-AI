import express from 'express';
const router = express.Router();
import {
  updateUserProfile,
  updateUserPassword,
} from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';

router.put('/profile', protect, updateUserProfile);
router.put('/password', protect, updateUserPassword);

export default router;

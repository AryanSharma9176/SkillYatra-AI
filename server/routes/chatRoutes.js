import express from 'express';
const router = express.Router();
import { sendMessage, getChatHistory } from '../controllers/chatController.js';
import { protect } from '../middleware/authMiddleware.js';

router.post('/', protect, sendMessage);
router.get('/history', protect, getChatHistory);

export default router;

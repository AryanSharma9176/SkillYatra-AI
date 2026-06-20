import asyncHandler from 'express-async-handler';
import ChatHistory from '../models/chatHistoryModel.js';
import getGroqClient, { getGroqModel } from '../utils/groqClient.js';

// @desc    Send a chat message
// @route   POST /api/chat
// @access  Private
const sendMessage = asyncHandler(async (req, res) => {
  const { message } = req.body;
  const userId = req.user._id;
  const trimmedMessage = typeof message === 'string' ? message.trim() : '';

  if (!trimmedMessage) {
    res.status(400);
    throw new Error('Message is required');
  }

  let chatHistory = await ChatHistory.findOne({ userId });
  if (!chatHistory) {
    chatHistory = new ChatHistory({ userId, messages: [] });
  }

  chatHistory.messages.push({ sender: 'user', text: trimmedMessage });

  const prompt = `
    You are SkillPath AI, a helpful assistant for students learning technology.
    A user has asked the following question: "${trimmedMessage}"
    Provide a clear, concise, and helpful answer.
    You can answer questions about technology, careers, and learning strategies.
  `;

  try {
    const completion = await getGroqClient().chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: getGroqModel('chat'),
      temperature: 0.5,
    });

    const aiResponse = completion.choices?.[0]?.message?.content || '';
    chatHistory.messages.push({ sender: 'ai', text: aiResponse });

    await chatHistory.save();
    res.json({ answer: aiResponse });
  } catch (error) {
    console.error('Error getting chat response from Groq:', error);
    res.status(error.statusCode || 500).json({ message: 'Failed to get chat response' });
  }
});

// @desc    Get chat history
// @route   GET /api/chat/history
// @access  Private
const getChatHistory = asyncHandler(async (req, res) => {
  const chatHistory = await ChatHistory.findOne({ userId: req.user._id });
  if (chatHistory) {
    res.json(chatHistory);
  } else {
    res.json({ messages: [] });
  }
});

export { sendMessage, getChatHistory };

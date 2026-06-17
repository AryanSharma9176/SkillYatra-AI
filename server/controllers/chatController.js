import asyncHandler from 'express-async-handler';
import ChatHistory from '../models/chatHistoryModel.js';
import Groq from 'groq-sdk';



// @desc    Send a chat message
// @route   POST /api/chat
// @access  Private
const sendMessage = asyncHandler(async (req, res) => {
    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
  const { message } = req.body;
  const userId = req.user._id;

  let chatHistory = await ChatHistory.findOne({ userId });
  if (!chatHistory) {
    chatHistory = new ChatHistory({ userId, messages: [] });
  }

  chatHistory.messages.push({ sender: 'user', text: message });

  const prompt = `
    You are SkillPath AI, a helpful assistant for students learning technology.
    A user has asked the following question: "${message}"
    Provide a clear, concise, and helpful answer.
    You can answer questions about technology, careers, and learning strategies.
  `;

  try {
    const completion = await groq.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'llama3-8b-8192',
    });

    const aiResponse = completion.choices[0].message.content;
    chatHistory.messages.push({ sender: 'ai', text: aiResponse });

    await chatHistory.save();
    res.json({ answer: aiResponse });
  } catch (error) {
    console.error('Error getting chat response from Groq:', error);
    res.status(500).json({ message: 'Failed to get chat response' });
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

import mongoose from 'mongoose';

const chatHistorySchema = mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  messages: [
    {
      sender: String, // 'user' or 'ai'
      text: String,
      timestamp: {
        type: Date,
        default: Date.now,
      },
    },
  ],
});

const ChatHistory = mongoose.model('ChatHistory', chatHistorySchema);

export default ChatHistory;

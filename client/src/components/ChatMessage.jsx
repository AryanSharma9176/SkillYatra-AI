import React from 'react';
import { useAuth } from '../context/AuthContext';

const ChatMessage = ({ message }) => {
  const { user } = useAuth();
  const isUser = message.sender === 'user';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`p-3 rounded-lg max-w-lg ${isUser ? 'bg-indigo-600 text-white' : 'bg-gray-700'}`}>
        <p>{message.text}</p>
      </div>
    </div>
  );
};

export default ChatMessage;

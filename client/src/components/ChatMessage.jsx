import React from 'react';
import { motion } from 'framer-motion';
import { Bot, User2 } from 'lucide-react';

const ChatMessage = ({ message }) => {
  const isUser = message.sender === 'user';

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`mb-4 flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex max-w-[85%] items-start gap-3 rounded-2xl border p-4 sm:max-w-[72%] ${isUser ? 'border-indigo-500/30 bg-indigo-500/15 text-[rgb(var(--text))]' : 'border-[rgb(var(--border))] bg-[rgba(var(--card),0.84)] text-[rgb(var(--text))]'}`}>
        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl ${isUser ? 'bg-indigo-500 text-white' : 'border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.38)] text-indigo-500'}`}>
          {isUser ? <User2 className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
        </div>
        <div className="space-y-2">
          <p className="whitespace-pre-wrap text-sm leading-7">{message.text}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default ChatMessage;

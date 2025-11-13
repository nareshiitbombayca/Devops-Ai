import React, { useEffect, useRef } from 'react';
import { Sender, Message } from '../types';
import { BotIcon, UserIcon } from './Icons';
import MarkdownRenderer from './MarkdownRenderer';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const messageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // We scroll from App.tsx now to ensure the view scrolls after the message is fully rendered.
  }, []);

  if (message.sender === Sender.System) {
    return (
      <div ref={messageRef} className="text-center text-xs text-text-secondary-light dark:text-text-secondary-dark my-2 font-mono">
        {message.content}
      </div>
    );
  }

  const isUser = message.sender === Sender.User;

  const bubbleClasses = isUser
    ? 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white'
    : 'bg-component-light dark:bg-component-dark text-text-light dark:text-text-dark border border-border-light dark:border-border-dark';
  
  const alignmentClasses = isUser ? 'justify-end' : 'justify-start';

  const Avatar = () => (
    <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ring-2 ring-white/10 ${isUser ? 'bg-blue-200 dark:bg-blue-900/50' : 'bg-gray-200 dark:bg-gray-700'}`}>
        {isUser ? <UserIcon className="w-6 h-6 text-primary-light dark:text-primary-dark" /> : <BotIcon className="w-6 h-6 text-text-secondary-light dark:text-text-secondary-dark" />}
    </div>
  );

  return (
    <div ref={messageRef} className={`flex items-start gap-3 ${alignmentClasses} animate-fadeInUp`}>
      {!isUser && <Avatar />}
      <div className={`max-w-xl lg:max-w-2xl xl:max-w-3xl rounded-lg p-4 shadow-sm ${bubbleClasses}`}>
        <MarkdownRenderer content={message.content} />
      </div>
      {isUser && <Avatar />}
    </div>
  );
};

export default ChatMessage;

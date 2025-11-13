import React from 'react';
import { Conversation } from '../types';
import { PlusIcon, TrashIcon, BotIcon, MoonIcon, SunIcon } from './Icons';

interface HistorySidebarProps {
  conversations: Conversation[];
  activeConversationId: string | null;
  onNewChat: () => void;
  onSelectConversation: (id: string) => void;
  onDeleteConversation: (id: string) => void;
  onNavigateToHome: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const HistorySidebar: React.FC<HistorySidebarProps> = ({ conversations, activeConversationId, onNewChat, onSelectConversation, onDeleteConversation, onNavigateToHome, theme, toggleTheme }) => {
  return (
    <div className="flex flex-col h-full bg-component-light dark:bg-component-dark border-r border-border-light dark:border-border-dark text-text-light dark:text-text-dark">
      <div className="p-4 border-b border-border-light dark:border-border-dark flex items-center justify-between flex-shrink-0">
         <div className="flex items-center space-x-3 cursor-pointer" onClick={onNavigateToHome} title="Back to Home">
            <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-indigo-500 text-white">
              <BotIcon className="w-5 h-5"/>
            </div>
            <h1 className="text-xl font-bold">
              DevOps AI
            </h1>
          </div>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-text-secondary-light dark:text-text-secondary-dark hover:bg-background-light dark:hover:bg-background-dark hover:text-primary-light dark:hover:text-primary-dark transition-all transform hover:scale-110"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <MoonIcon className="w-5 h-5" /> : <SunIcon className="w-5 h-5" />}
        </button>
      </div>
      <div className="p-2 flex-shrink-0">
        <button 
          onClick={onNewChat}
          className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 text-sm font-medium border border-border-light dark:border-border-dark rounded-lg hover:bg-primary-light/10 dark:hover:bg-primary-dark/10 hover:text-primary-light dark:hover:text-primary-dark transition-colors transform hover:scale-[1.02]"
        >
          <PlusIcon className="w-5 h-5" />
          <span>New Chat</span>
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-2">
        <p className="px-2 text-xs font-semibold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider mb-2">History</p>
        {conversations.length === 0 ? (
          <div className="px-3 py-2 text-sm text-center text-text-secondary-light dark:text-text-secondary-dark">
            No past conversations.
          </div>
        ) : (
          <nav className="flex flex-col space-y-1">
            {conversations.map((convo) => (
              <div key={convo.id} className="group relative">
                <button
                  onClick={() => onSelectConversation(convo.id)}
                  className={`w-full text-left px-3 py-2 text-sm rounded-md truncate transition-colors ${
                    activeConversationId === convo.id
                      ? 'bg-primary-light/20 dark:bg-primary-dark/20 text-primary-light dark:text-primary-dark font-medium'
                      : 'hover:bg-gray-200/50 dark:hover:bg-gray-700/50'
                  }`}
                >
                  {convo.title}
                </button>
                <button
                   onClick={(e) => {
                      e.stopPropagation();
                      onDeleteConversation(convo.id);
                   }}
                   className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-md text-text-secondary-light dark:text-text-secondary-dark hover:bg-red-500/10 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                   aria-label="Delete conversation"
                >
                  <TrashIcon className="w-4 h-4" />
                </button>
              </div>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
};

export default HistorySidebar;

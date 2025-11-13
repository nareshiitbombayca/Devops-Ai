import React from 'react';
import { SunIcon, MoonIcon, BotIcon } from './Icons';

interface HeaderProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  onNavigateToHome: () => void;
}

const Header: React.FC<HeaderProps> = ({ theme, toggleTheme, onNavigateToHome }) => {
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between p-4 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-xl shadow-sm border-b border-border-light dark:border-border-dark">
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-indigo-500 text-white">
          <BotIcon className="w-5 h-5"/>
        </div>
        <h1 className="text-xl md:text-2xl font-bold text-text-light dark:text-text-dark">
          DevOps AI
        </h1>
      </div>
      <div className="flex items-center space-x-4">
        <nav className="hidden md:flex items-center space-x-6">
            <button 
                onClick={onNavigateToHome} 
                className="font-medium text-text-secondary-light dark:text-text-secondary-dark hover:text-primary-light dark:hover:text-primary-dark transition-all transform hover:-translate-y-0.5"
            >
                Home
            </button>
            <span className="font-semibold text-primary-light dark:text-primary-dark border-b-2 border-primary-light dark:border-primary-dark pb-1">
                AI Assistant
            </span>
        </nav>
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full text-text-secondary-light dark:text-text-secondary-dark hover:bg-component-light dark:hover:bg-component-dark hover:text-primary-light dark:hover:text-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-light dark:focus:ring-primary-dark focus:ring-offset-background-light dark:focus:ring-offset-background-dark transition-all transform hover:scale-110"
          aria-label="Toggle theme"
        >
          {theme === 'light' ? <MoonIcon className="w-6 h-6" /> : <SunIcon className="w-6 h-6" />}
        </button>
      </div>
    </header>
  );
};

export default Header;

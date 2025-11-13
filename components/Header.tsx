import React from 'react';
import { SunIcon, MoonIcon, MenuIcon } from './Icons';

interface HeaderProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  onToggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ theme, toggleTheme, onToggleSidebar }) => {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between p-4 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-xl border-b border-border-light dark:border-border-dark md:hidden">
      <button 
        onClick={onToggleSidebar} 
        className="p-2 rounded-full text-text-secondary-light dark:text-text-secondary-dark hover:bg-component-light dark:hover:bg-component-dark"
        aria-label="Open sidebar"
      >
        <MenuIcon className="w-6 h-6"/>
      </button>
      <h1 className="text-xl font-bold text-text-light dark:text-text-dark">
        DevOps AI
      </h1>
      <button
        onClick={toggleTheme}
        className="p-2 rounded-full text-text-secondary-light dark:text-text-secondary-dark hover:bg-component-light dark:hover:bg-component-dark"
        aria-label="Toggle theme"
      >
        {theme === 'light' ? <MoonIcon className="w-5 h-5" /> : <SunIcon className="w-5 h-5" />}
      </button>
    </header>
  );
};

export default Header;

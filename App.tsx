import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Sender, Message } from './types';
import { geminiService } from './services/geminiService';
import Header from './components/Header';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import LoadingIndicator from './components/LoadingIndicator';
import LandingPage from './components/LandingPage';
import { BotIcon } from './components/Icons';

type Theme = 'light' | 'dark';

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('dark');
  const [view, setView] = useState<'landing' | 'chat'>('landing');

  const initialMessage: Message = {
    id: `system-${Date.now()}`,
    sender: Sender.System,
    content: "You’re chatting with DevOps AI. Your 24/7 CI/CD and Cloud helper.",
  };

  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as Theme | null;
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
    setTheme(initialTheme);
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);
  
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };
  
  const handleNavigateToChat = () => {
    setView('chat');
  };
  
  const handleNavigateToHome = () => {
    setView('landing');
    setMessages([initialMessage]);
  };

  const handleSendMessage = useCallback(async (text: string) => {
    if (!text.trim()) return;
    if (messages.length === 1 && messages[0].sender === Sender.System) {
        setMessages([]); // Clear initial system message on first user message
    }

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: Sender.User,
      content: text,
    };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    const aiMessageId = `ai-${Date.now()}`;
    setMessages(prev => [...prev, { id: aiMessageId, sender: Sender.AI, content: '' }]);

    try {
      const stream = await geminiService.sendMessageStream(text);
      let contentBuffer = '';
      for await (const chunk of stream) {
        const chunkText = chunk.text;
        contentBuffer += chunkText;
        setMessages(prev =>
          prev.map(msg =>
            msg.id === aiMessageId ? { ...msg, content: contentBuffer } : msg
          )
        );
      }
    } catch (error) {
      console.error("Error sending message to Gemini:", error);
      setMessages(prev =>
        prev.map(msg =>
          msg.id === aiMessageId ? { ...msg, content: "Sorry, I encountered an error. Please try again." } : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  }, [messages]);
  
  if (view === 'landing') {
    return <LandingPage onNavigateToChat={handleNavigateToChat} theme={theme} toggleTheme={toggleTheme} />;
  }
  
  const examplePrompts = [
      "Explain Kubernetes Pods",
      "Generate a Dockerfile for Node.js",
      "How to monitor AWS logs?"
  ];

  return (
    <div className="flex flex-col h-screen bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark transition-colors duration-300 antialiased">
      <Header theme={theme} toggleTheme={toggleTheme} onNavigateToHome={handleNavigateToHome} />
      <main ref={chatContainerRef} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        {messages.length > 0 ? (
          <>
            {messages.map(msg => (
              <ChatMessage key={msg.id} message={msg} />
            ))}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center text-text-secondary-light dark:text-text-secondary-dark">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 text-white flex items-center justify-center mb-4 ring-4 ring-primary-light/20 dark:ring-primary-dark/20">
                <BotIcon className="w-8 h-8"/>
            </div>
            <h2 className="text-2xl font-bold text-text-light dark:text-text-dark">DevOps AI Assistant</h2>
            <p className="max-w-md">Ask anything — from CI/CD pipelines to Kubernetes deployment scripts — and let the AI guide you instantly.</p>
          </div>
        )}
        {isLoading && messages[messages.length - 1]?.sender === Sender.AI && (
          <div className="flex justify-start">
             <div className="flex items-center space-x-3">
                 <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-gray-200 dark:bg-gray-700">
                    <BotIcon className="w-6 h-6 text-text-secondary-light dark:text-text-secondary-dark" />
                 </div>
                 <div className="p-4 rounded-lg bg-component-light dark:bg-component-dark">
                    <LoadingIndicator />
                 </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </main>
      <div className="p-4 bg-background-light dark:bg-background-dark border-t border-border-light dark:border-border-dark">
        <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap items-center justify-center gap-2 mb-3">
                {examplePrompts.map(prompt => (
                    <button 
                        key={prompt} 
                        onClick={() => handleSendMessage(prompt)}
                        disabled={isLoading}
                        className="px-3 py-1.5 text-sm bg-component-light dark:bg-component-dark border border-border-light dark:border-border-dark text-text-secondary-light dark:text-text-secondary-dark rounded-full hover:bg-primary-light/10 dark:hover:bg-primary-dark/10 hover:text-primary-light dark:hover:text-primary-dark hover:border-primary-light/50 dark:hover:border-primary-dark/50 disabled:opacity-50 transition-all transform hover:scale-105"
                    >
                        {prompt}
                    </button>
                ))}
            </div>
            <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
};

export default App;

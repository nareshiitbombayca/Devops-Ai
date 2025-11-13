import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Sender, Message, Conversation } from './types';
import { geminiService } from './services/geminiService';
import { chatHistoryService } from './services/chatHistoryService';
import Header from './components/Header';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import LoadingIndicator from './components/LoadingIndicator';
import LandingPage from './components/LandingPage';
import HistorySidebar from './components/HistorySidebar';
import { BotIcon, XIcon } from './components/Icons';

type Theme = 'light' | 'dark';

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('dark');
  const [view, setView] = useState<'landing' | 'chat'>('landing');

  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const initialSystemMessage: Message = {
    id: `system-${Date.now()}`,
    sender: Sender.System,
    content: "You’re chatting with DevOps AI. Your 24/7 CI/CD and Cloud helper.",
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as Theme | null;
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
    setTheme(initialTheme);
  }, []);

  // Load history on mount
  useEffect(() => {
    const loadedHistory = chatHistoryService.getHistory();
    if (loadedHistory.length > 0) {
        setConversations(loadedHistory);
        const lastActiveId = chatHistoryService.getLastActiveConversationId();
        if (lastActiveId && loadedHistory.find(c => c.id === lastActiveId)) {
            setActiveConversationId(lastActiveId);
        }
    }
  }, []);

  // Save history on change
  useEffect(() => {
      chatHistoryService.saveHistory(conversations);
      chatHistoryService.saveLastActiveConversationId(activeConversationId);
  }, [conversations, activeConversationId]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);
  
  const activeMessages = useMemo(() => {
    if (!activeConversationId) {
      return [initialSystemMessage];
    }
    const activeConvo = conversations.find(c => c.id === activeConversationId);
    return activeConvo && activeConvo.messages.length > 0 ? activeConvo.messages : [initialSystemMessage];
  }, [activeConversationId, conversations]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeMessages, isLoading]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };
  
  const handleNavigateToChat = () => {
    setView('chat');
  };
  
  const handleNavigateToHome = () => {
    setView('landing');
  };

  const handleNewChat = useCallback(() => {
    setActiveConversationId(null);
    setIsLoading(false);
    setIsSidebarOpen(false); // Close sidebar on mobile after action
  }, []);

  const handleSelectConversation = useCallback((id: string) => {
    if(isLoading) return;
    setActiveConversationId(id);
    setIsSidebarOpen(false); // Close sidebar on mobile after action
  }, [isLoading]);

  const handleDeleteConversation = useCallback((id: string) => {
    geminiService.clearChatSession(id);
    setConversations(prev => prev.filter(c => c.id !== id));
    if (activeConversationId === id) {
      setActiveConversationId(null);
    }
  }, [activeConversationId]);

  const handleSendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = { id: `user-${Date.now()}`, sender: Sender.User, content: text };
    let currentConvoId = activeConversationId;
    let historyForGemini: Message[] = [];

    if (!currentConvoId) { // This is a new chat
      const newConversation: Conversation = {
        id: `convo-${Date.now()}`,
        title: text.substring(0, 40) + (text.length > 40 ? '...' : ''),
        messages: [userMessage],
      };
      currentConvoId = newConversation.id;
      setConversations(prev => [newConversation, ...prev]);
      setActiveConversationId(currentConvoId);
    } else { // This is an existing chat
      historyForGemini = conversations.find(c => c.id === currentConvoId)?.messages || [];
      setConversations(prev => prev.map(c =>
        c.id === currentConvoId ? { ...c, messages: [...c.messages, userMessage] } : c
      ));
    }
    
    setIsLoading(true);
    const aiMessageId = `ai-${Date.now()}`;

    // Add placeholder for streaming AI message
    setConversations(prev => prev.map(c =>
      c.id === currentConvoId ? { ...c, messages: [...c.messages, { id: aiMessageId, sender: Sender.AI, content: '' }] } : c
    ));

    try {
      const stream = await geminiService.sendMessageStream(text, currentConvoId, historyForGemini);
      let contentBuffer = '';
      for await (const chunk of stream) {
        const chunkText = chunk.text;
        if (chunkText) {
          contentBuffer += chunkText;
          setConversations(prev => prev.map(c => {
            if (c.id !== currentConvoId) return c;
            const updatedMessages = c.messages.map(m =>
              m.id === aiMessageId ? { ...m, content: contentBuffer } : m
            );
            return { ...c, messages: updatedMessages };
          }));
        }
      }
    } catch (error) {
      console.error("Error sending message to Gemini:", error);
      setConversations(prev => prev.map(c => {
        if (c.id !== currentConvoId) return c;
        return {
          ...c,
          messages: c.messages.map(m =>
            m.id === aiMessageId ? { ...m, content: "Sorry, I encountered an error. Please try again." } : m
          )
        };
      }));
    } finally {
      setIsLoading(false);
    }
  }, [activeConversationId, conversations, isLoading]);
  
  if (view === 'landing') {
    return <LandingPage onNavigateToChat={handleNavigateToChat} theme={theme} toggleTheme={toggleTheme} />;
  }
  
  const examplePrompts = [
      "Explain Kubernetes Pods",
      "Generate a Dockerfile for Node.js",
      "How to monitor AWS logs?"
  ];

  return (
    <div className="flex h-screen bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark transition-colors duration-300 antialiased overflow-hidden">
      {/* Sidebar for Desktop */}
      <div className="hidden md:flex md:w-72 flex-shrink-0">
        <HistorySidebar
          conversations={conversations}
          activeConversationId={activeConversationId}
          onNewChat={handleNewChat}
          onSelectConversation={handleSelectConversation}
          onDeleteConversation={handleDeleteConversation}
          onNavigateToHome={handleNavigateToHome}
          theme={theme}
          toggleTheme={toggleTheme}
        />
      </div>

      {/* Mobile Sidebar (off-canvas) */}
      <div className={`fixed inset-0 z-40 transform transition-transform duration-300 ease-in-out md:hidden ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="relative w-72 h-full">
            <HistorySidebar
                conversations={conversations}
                activeConversationId={activeConversationId}
                onNewChat={handleNewChat}
                onSelectConversation={handleSelectConversation}
                onDeleteConversation={handleDeleteConversation}
                onNavigateToHome={handleNavigateToHome}
                theme={theme}
                toggleTheme={toggleTheme}
            />
        </div>
        <div className="absolute top-4 right-4">
             <button onClick={() => setIsSidebarOpen(false)} className="p-2 rounded-full bg-component-light/80 dark:bg-component-dark/80 backdrop-blur-sm">
                <XIcon className="w-6 h-6"/>
            </button>
        </div>
      </div>
      {isSidebarOpen && <div className="fixed inset-0 bg-black/60 z-30 md:hidden" onClick={() => setIsSidebarOpen(false)}></div>}


      <div className="flex flex-col flex-1 h-screen">
        <Header theme={theme} toggleTheme={toggleTheme} onToggleSidebar={() => setIsSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          {activeMessages.length <= 1 && !activeConversationId ? (
             <div className="flex flex-col items-center justify-center h-full text-center text-text-secondary-light dark:text-text-secondary-dark">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 text-white flex items-center justify-center mb-4 ring-4 ring-primary-light/20 dark:ring-primary-dark/20">
                    <BotIcon className="w-8 h-8"/>
                </div>
                <h2 className="text-2xl font-bold text-text-light dark:text-text-dark">DevOps AI Assistant</h2>
                <p className="max-w-md">Ask anything — from CI/CD pipelines to Kubernetes deployment scripts — and let the AI guide you instantly.</p>
              </div>
          ) : (
            <>
              {activeMessages.map(msg => (
                <ChatMessage key={msg.id} message={msg} />
              ))}
            </>
          )}
          {isLoading && activeMessages[activeMessages.length - 1]?.sender === Sender.AI && (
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
    </div>
  );
};

export default App;

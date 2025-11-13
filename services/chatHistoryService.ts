import { Conversation } from '../types';

const HISTORY_KEY = 'devops-ai-chat-history';
const LAST_ACTIVE_ID_KEY = 'lastActiveConversationId';

class ChatHistoryService {
  public getHistory(): Conversation[] {
    try {
      const storedHistory = localStorage.getItem(HISTORY_KEY);
      return storedHistory ? JSON.parse(storedHistory) : [];
    } catch (error) {
      console.error("Failed to parse chat history from localStorage", error);
      // If parsing fails, clear the corrupted data to prevent future errors
      localStorage.removeItem(HISTORY_KEY);
      return [];
    }
  }

  public saveHistory(conversations: Conversation[]): void {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(conversations));
    } catch (error) {
      console.error("Failed to save chat history to localStorage", error);
    }
  }
  
  public getLastActiveConversationId(): string | null {
    return localStorage.getItem(LAST_ACTIVE_ID_KEY);
  }

  public saveLastActiveConversationId(id: string | null): void {
    if (id) {
      localStorage.setItem(LAST_ACTIVE_ID_KEY, id);
    } else {
      localStorage.removeItem(LAST_ACTIVE_ID_KEY);
    }
  }
}

export const chatHistoryService = new ChatHistoryService();

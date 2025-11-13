import { GoogleGenAI, Chat } from "@google/genai";
import { Message, Sender } from '../types';

const API_KEY = process.env.API_KEY;

class GeminiService {
  private ai: GoogleGenAI;
  private chats: Map<string, Chat> = new Map();

  constructor() {
    if (!API_KEY) {
      throw new Error("API_KEY is not defined. Please set it in your environment variables.");
    }
    this.ai = new GoogleGenAI({ apiKey: API_KEY });
  }

  private getChat(conversationId: string, history: Message[]): Chat {
    if (this.chats.has(conversationId)) {
        return this.chats.get(conversationId)!;
    }

    const geminiHistory = history
      .filter(m => m.sender !== Sender.System && m.content) // Filter out system and empty AI messages
      .map(m => ({
          role: m.sender === Sender.User ? 'user' : 'model',
          parts: [{ text: m.content }]
      }));

    const chat = this.ai.chats.create({
      model: 'gemini-2.5-flash',
      history: geminiHistory,
      config: {
        systemInstruction: `You are an expert DevOps assistant named 'DevOps AI'. Provide concise, accurate, and helpful information.
- When providing code or configuration, always use markdown code blocks with the correct language identifier (e.g., \`\`\`yaml, \`\`\`bash, \`\`\`python).
- Your answers should be structured, clear, and focused on solving the user's problem.
- Be friendly and professional.`,
      },
    });

    this.chats.set(conversationId, chat);
    return chat;
  }

  public async sendMessageStream(message: string, conversationId: string, history: Message[]) {
    const chat = this.getChat(conversationId, history);
    const result = await chat.sendMessageStream({ message });
    return result;
  }
  
  public clearChatSession(conversationId: string): void {
    this.chats.delete(conversationId);
  }

  public resetAllChatSessions(): void {
    this.chats.clear();
  }
}

export const geminiService = new GeminiService();

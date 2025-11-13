
import { GoogleGenAI, Chat } from "@google/genai";

const API_KEY = process.env.API_KEY;

class GeminiService {
  private ai: GoogleGenAI;
  private chat: Chat;

  constructor() {
    if (!API_KEY) {
      throw new Error("API_KEY is not defined. Please set it in your environment variables.");
    }
    this.ai = new GoogleGenAI({ apiKey: API_KEY });
    this.chat = this.ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: `You are an expert DevOps assistant named 'DevOps AI'. Provide concise, accurate, and helpful information.
- When providing code or configuration, always use markdown code blocks with the correct language identifier (e.g., \`\`\`yaml, \`\`\`bash, \`\`\`python).
- Your answers should be structured, clear, and focused on solving the user's problem.
- Be friendly and professional.`,
      },
    });
  }

  public async sendMessageStream(message: string) {
    const result = await this.chat.sendMessageStream({ message });
    return result;
  }
}

export const geminiService = new GeminiService();

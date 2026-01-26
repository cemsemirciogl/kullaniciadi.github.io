
import { GoogleGenAI } from "@google/genai";
import { AI_SYSTEM_INSTRUCTION } from "../constants";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    // Always use a named parameter for the API key and use the environment variable directly.
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  }

  async generateResponse(history: { role: 'user' | 'assistant', content: string }[]) {
    // Map history to the format expected by the SDK, using 'user' and 'model' roles.
    const formattedHistory = history.map(h => ({
      role: h.role === 'user' ? 'user' : 'model',
      parts: [{ text: h.content }]
    }));

    try {
      // Use ai.models.generateContent with the model name and contents.
      // 'gemini-3-flash-preview' is selected for basic text tasks.
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: formattedHistory,
        config: {
          systemInstruction: AI_SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });

      // Directly access the .text property of GenerateContentResponse.
      return response.text || "Üzgünüm, şu an yanıt veremiyorum. Lütfen daha sonra tekrar deneyiniz.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Bağlantıda bir sorun oluştu. Lütfen tekrar deneyin.";
    }
  }
}

export const geminiService = new GeminiService();

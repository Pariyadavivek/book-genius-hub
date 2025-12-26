
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const geminiService = {
  getChatbotResponse: async (message: string, context: string): Promise<string> => {
    if (!API_KEY) return "API Key is missing. Please configure your environment.";

    try {
      const ai = new GoogleGenAI({ apiKey: API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Context: You are a friendly reading assistant for the Book Tracker app. Here is the user's current reading list info: ${context}. User's question: ${message}`,
        config: {
          systemInstruction: "Keep responses brief, helpful, and focused on books or app support. Encourage the user to read more.",
          temperature: 0.7,
        },
      });
      
      return response.text || "I'm sorry, I couldn't generate a response.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "There was an error connecting to my AI brain. Please try again later.";
    }
  }
};

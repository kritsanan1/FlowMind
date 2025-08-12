import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private genAI: GoogleGenAI;

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    
    this.genAI = new GoogleGenAI({ apiKey });
  }

  async generateContent(topic: string, platforms: string[], tone: string = 'professional'): Promise<string> {
    const prompt = `Create engaging social media content about "${topic}" with a ${tone} tone for platforms: ${platforms.join(', ')}. Make it compelling and platform-appropriate.`;
    
    try {
      const response = await this.genAI.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      return response.text || "Failed to generate content";
    } catch (error) {
      console.error('Error generating content with Gemini:', error);
      throw new Error('Failed to generate content');
    }
  }
}

export const geminiService = new GeminiService();
import { GoogleGenAI } from "@google/genai";

class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY || '';
    if (!apiKey) {
      console.warn('GEMINI_API_KEY not found in environment variables');
    }
    this.ai = new GoogleGenAI({ apiKey });
  }

  async generateContent(topic: string, platforms: string[] = [], tone: string = 'professional'): Promise<string> {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('Gemini API key not configured');
    }

    const platformText = platforms.length > 0 ? `for ${platforms.join(', ')}` : '';
    const prompt = `Create engaging social media content about "${topic}" ${platformText}. 
    
    Tone: ${tone}
    
    Requirements:
    - Keep it concise and engaging
    - Include relevant hashtags
    - Make it suitable for social media
    - Ensure it matches the ${tone} tone
    - If multiple platforms are specified, optimize for cross-platform posting
    
    Return only the content without any additional formatting or explanations.`;

    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      return response.text || "Unable to generate content at this time.";
    } catch (error) {
      console.error('Error generating content with Gemini:', error);
      throw new Error('Failed to generate content');
    }
  }

  async analyzeSentiment(text: string): Promise<{ rating: number; confidence: number }> {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('Gemini API key not configured');
    }

    const systemPrompt = `You are a sentiment analysis expert. 
    Analyze the sentiment of the text and provide a rating from 1 to 5 stars and a confidence score between 0 and 1.
    Respond with JSON in this format: {'rating': number, 'confidence': number}`;

    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-2.5-pro",
        config: {
          systemInstruction: systemPrompt,
          responseMimeType: "application/json",
          responseSchema: {
            type: "object",
            properties: {
              rating: { type: "number" },
              confidence: { type: "number" },
            },
            required: ["rating", "confidence"],
          },
        },
        contents: text,
      });

      const rawJson = response.text;
      if (rawJson) {
        const data = JSON.parse(rawJson);
        return data;
      } else {
        throw new Error("Empty response from model");
      }
    } catch (error) {
      console.error('Error analyzing sentiment with Gemini:', error);
      throw new Error('Failed to analyze sentiment');
    }
  }

  async generateContentSuggestions(topic: string, count: number = 5): Promise<string[]> {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('Gemini API key not configured');
    }

    const prompt = `Generate ${count} different social media post ideas about "${topic}". 
    Each idea should be:
    - Unique and engaging
    - Suitable for professional social media posting
    - Include relevant hashtags
    - Be concise (under 280 characters for Twitter compatibility)
    
    Return as a JSON array of strings: ["post1", "post2", ...]`;

    try {
      const response = await this.ai.models.generateContent({
        model: "gemini-2.5-flash",
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: "array",
            items: { type: "string" },
          },
        },
        contents: prompt,
      });

      const rawJson = response.text;
      if (rawJson) {
        return JSON.parse(rawJson);
      } else {
        throw new Error("Empty response from model");
      }
    } catch (error) {
      console.error('Error generating content suggestions with Gemini:', error);
      throw new Error('Failed to generate content suggestions');
    }
  }
}

export const geminiService = new GeminiService();

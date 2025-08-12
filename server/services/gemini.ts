import { GoogleGenAI } from "@google/genai";

class GeminiService {
  private apiKey: string;
  private baseUrl = 'https://generativelanguage.googleapis.com/v1/models';

  constructor() {
    this.apiKey = process.env.GOOGLE_GEMINI_API_KEY || '';
    if (!this.apiKey) {
      throw new Error('GOOGLE_GEMINI_API_KEY is required');
    }
  }

  async generateContent(prompt: string, context?: string) {
    try {
      const fullPrompt = context 
        ? `Context: ${context}\n\nPrompt: ${prompt}`
        : prompt;

      const response = await fetch(`${this.baseUrl}/gemini-pro:generateContent?key=${this.apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: fullPrompt
            }]
          }]
        })
      });

      if (!response.ok) {
        throw new Error(`Gemini API error: ${response.status}`);
      }

      const data = await response.json();
      return data.candidates[0]?.content?.parts[0]?.text || 'No content generated';
    } catch (error) {
      console.error('Error generating content:', error);
      throw error;
    }
  }

  async optimizeContentForPlatform(content: string, platform: string) {
    const platformPrompts = {
      twitter: 'Optimize this content for Twitter (280 characters max, engaging, hashtags):',
      linkedin: 'Optimize this content for LinkedIn (professional, thought leadership):',
      facebook: 'Optimize this content for Facebook (engaging, conversational):',
      instagram: 'Optimize this content for Instagram (visual-focused, hashtags, engaging):'
    };

    const prompt = platformPrompts[platform as keyof typeof platformPrompts] || 
                   'Optimize this content for social media:';

    return this.generateContent(`${prompt}\n\n${content}`);
  }

  async analyzeContentSentiment(content: string) {
    const prompt = `Analyze the sentiment of this content and provide a score from -1 (negative) to 1 (positive), along with key emotional indicators:\n\n${content}`;

    return this.generateContent(prompt);
  }

  async suggestHashtags(content: string, platform: string) {
    const prompt = `Suggest relevant hashtags for this ${platform} content (max 10, popular and niche mix):\n\n${content}`;

    return this.generateContent(prompt);
  }
}

export const geminiService = new GeminiService();
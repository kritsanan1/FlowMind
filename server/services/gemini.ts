
import { GoogleGenerativeAI } from "@google/generative-ai";

export interface ContentGenerationRequest {
  topic: string;
  platforms: string[];
  tone?: 'professional' | 'casual' | 'friendly' | 'authoritative' | 'humorous';
  contentType?: 'post' | 'story' | 'article' | 'caption';
  targetAudience?: string;
  keywords?: string[];
  callToAction?: string;
  includeHashtags?: boolean;
  maxLength?: number;
}

export interface GeneratedContent {
  content: string;
  platform: string;
  hashtags?: string[];
  estimatedEngagement?: string;
  optimizations?: string[];
}

export interface ContentAnalysis {
  sentiment: 'positive' | 'negative' | 'neutral';
  tone: string;
  readabilityScore: number;
  keyTopics: string[];
  suggestedImprovements: string[];
  platformOptimization: Record<string, string[]>;
}

export class GeminiService {
  private genAI: GoogleGenerativeAI;
  private model: any;

  constructor() {
    const apiKey = process.env.GOOGLE_GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GOOGLE_GEMINI_API_KEY environment variable is required");
    }
    
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  }

  async generateContent(request: ContentGenerationRequest): Promise<GeneratedContent[]> {
    const {
      topic,
      platforms,
      tone = 'professional',
      contentType = 'post',
      targetAudience,
      keywords = [],
      callToAction,
      includeHashtags = true,
      maxLength
    } = request;

    const prompt = this.buildContentPrompt(request);
    
    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      // Parse the response and create platform-specific content
      return this.parseGeneratedContent(text, platforms);
    } catch (error) {
      console.error('Error generating content with Gemini:', error);
      throw new Error('Failed to generate content');
    }
  }

  async analyzeContent(content: string): Promise<ContentAnalysis> {
    const prompt = `
      Analyze the following social media content and provide:
      1. Sentiment analysis (positive/negative/neutral)
      2. Tone assessment
      3. Readability score (1-10)
      4. Key topics mentioned
      5. Suggested improvements
      6. Platform-specific optimization suggestions

      Content: "${content}"

      Please respond in JSON format with the following structure:
      {
        "sentiment": "positive|negative|neutral",
        "tone": "description of tone",
        "readabilityScore": 1-10,
        "keyTopics": ["topic1", "topic2"],
        "suggestedImprovements": ["improvement1", "improvement2"],
        "platformOptimization": {
          "twitter": ["suggestion1", "suggestion2"],
          "instagram": ["suggestion1", "suggestion2"],
          "linkedin": ["suggestion1", "suggestion2"]
        }
      }
    `;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      // Clean and parse JSON response
      const cleanedText = text.replace(/```json|```/g, '').trim();
      return JSON.parse(cleanedText);
    } catch (error) {
      console.error('Error analyzing content:', error);
      throw new Error('Failed to analyze content');
    }
  }

  async generateHashtags(content: string, platform: string, count: number = 10): Promise<string[]> {
    const prompt = `
      Generate ${count} relevant hashtags for the following ${platform} content.
      Make sure hashtags are:
      - Relevant to the content
      - Popular but not oversaturated
      - Platform-appropriate
      - Mix of broad and niche tags

      Content: "${content}"

      Return only the hashtags in a comma-separated format without the # symbol.
    `;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      return text.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
    } catch (error) {
      console.error('Error generating hashtags:', error);
      return [];
    }
  }

  async optimizeForPlatform(content: string, platform: string): Promise<string> {
    const platformGuidelines = {
      twitter: "280 characters max, use trending hashtags, include engaging questions",
      instagram: "Engaging captions, 3-5 hashtags in comments, storytelling approach",
      linkedin: "Professional tone, industry insights, thought leadership",
      facebook: "Conversational, community-focused, encourage engagement",
      tiktok: "Trendy, fun, include trending sounds or challenges",
      youtube: "Descriptive, keyword-rich, include timestamps if applicable"
    };

    const guidelines = platformGuidelines[platform.toLowerCase() as keyof typeof platformGuidelines] || "General social media best practices";

    const prompt = `
      Optimize the following content for ${platform} following these guidelines: ${guidelines}

      Original content: "${content}"

      Please provide an optimized version that:
      1. Follows platform best practices
      2. Maintains the original message
      3. Maximizes engagement potential
      4. Uses appropriate tone and format

      Return only the optimized content.
    `;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text().trim();
    } catch (error) {
      console.error('Error optimizing content for platform:', error);
      return content; // Return original if optimization fails
    }
  }

  private buildContentPrompt(request: ContentGenerationRequest): string {
    const {
      topic,
      platforms,
      tone,
      contentType,
      targetAudience,
      keywords,
      callToAction,
      includeHashtags,
      maxLength
    } = request;

    return `
      Create engaging ${contentType} content about "${topic}" for the following platforms: ${platforms.join(', ')}.

      Requirements:
      - Tone: ${tone}
      ${targetAudience ? `- Target audience: ${targetAudience}` : ''}
      ${keywords.length > 0 ? `- Include keywords: ${keywords.join(', ')}` : ''}
      ${callToAction ? `- Include call-to-action: ${callToAction}` : ''}
      ${maxLength ? `- Maximum length: ${maxLength} characters` : ''}
      ${includeHashtags ? '- Include relevant hashtags' : ''}

      For each platform, provide:
      1. Platform-optimized content
      2. Recommended hashtags (if applicable)
      3. Engagement optimization tips

      Format the response as JSON with this structure:
      {
        "platformContent": [
          {
            "platform": "platform_name",
            "content": "optimized content",
            "hashtags": ["hashtag1", "hashtag2"],
            "tips": ["tip1", "tip2"]
          }
        ]
      }
    `;
  }

  private parseGeneratedContent(text: string, platforms: string[]): GeneratedContent[] {
    try {
      // Clean and parse JSON response
      const cleanedText = text.replace(/```json|```/g, '').trim();
      const parsed = JSON.parse(cleanedText);
      
      return parsed.platformContent?.map((item: any) => ({
        content: item.content,
        platform: item.platform,
        hashtags: item.hashtags || [],
        optimizations: item.tips || []
      })) || [];
    } catch (error) {
      console.error('Error parsing generated content:', error);
      
      // Fallback: create simple content for each platform
      return platforms.map(platform => ({
        content: text,
        platform,
        hashtags: [],
        optimizations: []
      }));
    }
  }
}

export const geminiService = new GeminiService();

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

  async generateContent(
    topic: string,
    platforms: string[],
    tone: string = "professional"
  ): Promise<string> {
    const platformSpecificGuidelines = {
      facebook:
        "Facebook posts should be engaging and shareable, use emojis, and encourage comments.",
      instagram:
        "Instagram content should be visually appealing, use relevant hashtags, and tell a story.",
      linkedin:
        "LinkedIn posts should be professional, educational, and industry-focused.",
      twitter:
        "Twitter posts should be concise, use trending hashtags, and encourage retweets.",
      youtube:
        "YouTube content should have compelling titles and descriptions that encourage views.",
      tiktok: "TikTok content should be fun, trendy, and authentic.",
    };

    const guidelines = platforms
      .map(
        (p) =>
          platformSpecificGuidelines[
            p as keyof typeof platformSpecificGuidelines
          ]
      )
      .filter(Boolean)
      .join(" ");

    const prompt = `Create engaging social media content about "${topic}" with a ${tone} tone for platforms: ${platforms.join(", ")}.

Platform guidelines: ${guidelines}

Requirements:
- Keep it engaging and authentic
- Use appropriate emojis
- Make it actionable or thought-provoking
- Optimize for each platform's best practices
- Keep it under 280 characters for Twitter, longer for other platforms

Generate the content:`;

    try {
      const response = await this.genAI.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      return response.text || "Failed to generate content";
    } catch (error) {
      console.error("Error generating content with Gemini:", error);
      throw new Error("Failed to generate content");
    }
  }

  async generateHashtags(
    topic: string,
    platforms: string[]
  ): Promise<string[]> {
    const prompt = `Generate 5-10 relevant hashtags for social media content about "${topic}" for platforms: ${platforms.join(", ")}.

Requirements:
- Mix of popular and niche hashtags
- Relevant to the topic
- Platform-appropriate
- No # symbol in response
- Return as comma-separated list

Hashtags:`;

    try {
      const response = await this.genAI.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      const hashtagText = response.text || "";
      return hashtagText
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => tag.length > 0);
    } catch (error) {
      console.error("Error generating hashtags with Gemini:", error);
      return [];
    }
  }

  async chatAssistant(
    message: string,
    context: string = "social_media_assistant"
  ): Promise<{ response: string; suggestions?: string[] }> {
    const systemPrompt = `You are an expert social media marketing assistant. You help users create better content, understand analytics, improve engagement, and develop effective social media strategies.

You can help with:
- Content creation and optimization
- Hashtag research and strategy
- Best posting times and frequency
- Platform-specific advice
- Engagement strategies
- Analytics interpretation
- Trend analysis
- Campaign planning

Always provide helpful, actionable advice. When appropriate, suggest follow-up questions or actions the user can take.`;

    const prompt = `${systemPrompt}

User message: ${message}

Provide a helpful response and optionally suggest 2-4 follow-up questions or actions:`;

    try {
      const response = await this.genAI.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      const responseText =
        response.text || "I'm here to help with your social media questions!";

      // Extract suggestions if the response includes them
      const suggestions = this.extractSuggestions(responseText);

      return {
        response: responseText,
        suggestions,
      };
    } catch (error) {
      console.error("Error in AI chat with Gemini:", error);
      return {
        response:
          "I'm experiencing some technical difficulties. Please try again later.",
        suggestions: [
          "Try asking about content creation",
          "Ask for platform-specific tips",
          "Request analytics help",
        ],
      };
    }
  }

  private extractSuggestions(text: string): string[] {
    // Simple suggestion extraction - look for common patterns
    const suggestions = [];

    if (text.includes("content")) {
      suggestions.push("Help me create content for [platform]");
    }
    if (text.includes("hashtag")) {
      suggestions.push("Generate hashtags for my topic");
    }
    if (text.includes("analytics") || text.includes("performance")) {
      suggestions.push("Explain my analytics data");
    }
    if (text.includes("strategy") || text.includes("plan")) {
      suggestions.push("Create a content strategy");
    }

    return suggestions.slice(0, 4); // Limit to 4 suggestions
  }

  async analyzePerformance(metrics: any): Promise<string> {
    const prompt = `Analyze these social media performance metrics and provide insights and recommendations:

${JSON.stringify(metrics, null, 2)}

Provide:
1. Key insights about performance
2. Areas for improvement
3. Specific recommendations
4. Next steps

Analysis:`;

    try {
      const response = await this.genAI.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      return (
        response.text || "Unable to analyze performance data at this time."
      );
    } catch (error) {
      console.error("Error analyzing performance with Gemini:", error);
      throw new Error("Failed to analyze performance");
    }
  }
}

export const geminiService = new GeminiService();

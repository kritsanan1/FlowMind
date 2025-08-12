interface AyrsharePost {
  post: string;
  platforms: string[];
  mediaUrls?: string[];
  scheduleDate?: string;
}

interface AyrshareResponse {
  status: string;
  id?: string;
  message?: string;
}

class AyrshareService {
  private apiKey: string;
  private baseUrl = 'https://app.ayrshare.com/api';

  constructor() {
    this.apiKey = process.env.AYRSHARE_API_KEY || '';
    if (!this.apiKey) {
      console.warn('AYRSHARE_API_KEY not found in environment variables');
    }
  }

  async publishPost(post: any): Promise<AyrshareResponse> {
    if (!this.apiKey) {
      throw new Error('Ayrshare API key not configured');
    }

    const platforms = Array.isArray(post.platforms) 
      ? post.platforms.map((p: any) => p.platform || p)
      : [];

    const payload: AyrsharePost = {
      post: post.content,
      platforms,
      mediaUrls: post.imageUrl ? [post.imageUrl] : undefined,
      scheduleDate: post.scheduledAt ? new Date(post.scheduledAt).toISOString() : undefined,
    };

    try {
      const response = await fetch(`${this.baseUrl}/post`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Ayrshare API error: ${response.status} ${errorText}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error publishing to Ayrshare:', error);
      throw error;
    }
  }

  async getPostAnalytics(postId: string): Promise<any> {
    if (!this.apiKey) {
      throw new Error('Ayrshare API key not configured');
    }

    try {
      const response = await fetch(`${this.baseUrl}/analytics/post/${postId}`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Ayrshare API error: ${response.status} ${errorText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching analytics from Ayrshare:', error);
      throw error;
    }
  }

  async getSocialProfiles(): Promise<any> {
    if (!this.apiKey) {
      throw new Error('Ayrshare API key not configured');
    }

    try {
      const response = await fetch(`${this.baseUrl}/profiles`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Ayrshare API error: ${response.status} ${errorText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching profiles from Ayrshare:', error);
      throw error;
    }
  }
}

export const ayrshareService = new AyrshareService();

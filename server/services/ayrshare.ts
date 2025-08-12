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
export class AyrshareService {
  private apiKey: string;
  private baseUrl = 'https://app.ayrshare.com/api';

  constructor() {
    this.apiKey = process.env.AYRSHARE_API_KEY || '';
    if (!this.apiKey) {
      throw new Error('AYRSHARE_API_KEY is required');
    }
  }

  async getUserProfiles(userId: string) {
    try {
      const response = await fetch(`${this.baseUrl}/profiles`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`Ayrshare API error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching user profiles:', error);
      throw error;
    }
  }

  async createPost(postData: {
    post: string;
    platforms: string[];
    mediaUrls?: string[];
    scheduleDate?: Date;
  }) {
    try {
      const payload = {
        post: postData.post,
        platforms: postData.platforms,
        ...(postData.mediaUrls && { mediaUrls: postData.mediaUrls }),
        ...(postData.scheduleDate && { scheduleDate: postData.scheduleDate.toISOString() })
      };

      const response = await fetch(`${this.baseUrl}/post`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`Ayrshare API error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error creating post:', error);
      throw error;
    }
  }

  async getPostAnalytics(postId: string) {
    try {
      const response = await fetch(`${this.baseUrl}/analytics/post/${postId}`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`Ayrshare API error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching post analytics:', error);
      throw error;
    }
  }

  async connectSocialAccount(platform: string, accessToken: string) {
    try {
      const response = await fetch(`${this.baseUrl}/profiles/${platform}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ accessToken })
      });

      if (!response.ok) {
        throw new Error(`Ayrshare API error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error connecting social account:', error);
      throw error;
    }
  }
}

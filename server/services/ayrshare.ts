
export interface AyrsharePostData {
  post: string;
  platforms: string[];
  mediaUrls?: string[];
  scheduleDate?: string;
  shortenLinks?: boolean;
  facebookOptions?: {
    isPhoto?: boolean;
    imageDescription?: string;
  };
  instagramOptions?: {
    imageDescription?: string;
  };
  linkedInOptions?: {
    commentForLinkedIn?: string;
  };
  twitterOptions?: {
    twitterThreads?: string[];
  };
}

export interface AyrshareProfile {
  platform: string;
  platformId: string;
  profileKey: string;
  name: string;
  username?: string;
  profilePicture?: string;
  followerCount?: number;
  isVerified?: boolean;
}

export class AyrshareService {
  private apiKey: string;
  private baseUrl = "https://app.ayrshare.com/api";

  constructor() {
    this.apiKey = process.env.AYRSHARE_API_KEY!;
    if (!this.apiKey) {
      throw new Error("AYRSHARE_API_KEY environment variable is required");
    }
  }

  private async makeRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
        ...options.headers,
      },
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`Ayrshare API error: ${response.status} - ${errorData}`);
    }

    return response.json();
  }

  // Post content to social media platforms
  async publishPost(postData: AyrsharePostData) {
    try {
      const result = await this.makeRequest('/post', {
        method: 'POST',
        body: JSON.stringify(postData),
      });
      
      console.log('Post published successfully:', result);
      return result;
    } catch (error) {
      console.error('Error publishing post:', error);
      throw error;
    }
  }

  // Get connected social media profiles
  async getProfiles(): Promise<AyrshareProfile[]> {
    try {
      const result = await this.makeRequest<{ profiles: AyrshareProfile[] }>('/profiles');
      return result.profiles || [];
    } catch (error) {
      console.error('Error fetching profiles:', error);
      throw error;
    }
  }

  // Get post analytics
  async getPostAnalytics(postId: string) {
    try {
      const result = await this.makeRequest(`/analytics/post/${postId}`);
      return result;
    } catch (error) {
      console.error('Error fetching post analytics:', error);
      throw error;
    }
  }

  // Get account analytics
  async getAccountAnalytics(platform?: string, startDate?: string, endDate?: string) {
    try {
      const params = new URLSearchParams();
      if (platform) params.append('platform', platform);
      if (startDate) params.append('startDate', startDate);
      if (endDate) params.append('endDate', endDate);
      
      const endpoint = `/analytics${params.toString() ? `?${params.toString()}` : ''}`;
      const result = await this.makeRequest(endpoint);
      return result;
    } catch (error) {
      console.error('Error fetching account analytics:', error);
      throw error;
    }
  }

  // Delete a scheduled post
  async deletePost(postId: string) {
    try {
      const result = await this.makeRequest(`/delete/${postId}`, {
        method: 'DELETE',
      });
      return result;
    } catch (error) {
      console.error('Error deleting post:', error);
      throw error;
    }
  }

  // Get post history
  async getPostHistory(lastRecords = 50, lastDays = 30) {
    try {
      const params = new URLSearchParams({
        lastRecords: lastRecords.toString(),
        lastDays: lastDays.toString(),
      });
      
      const result = await this.makeRequest(`/history?${params.toString()}`);
      return result;
    } catch (error) {
      console.error('Error fetching post history:', error);
      throw error;
    }
  }

  // Upload media to Ayrshare
  async uploadMedia(mediaUrl: string, fileName?: string) {
    try {
      const uploadData = {
        url: mediaUrl,
        fileName: fileName || 'upload'
      };
      
      const result = await this.makeRequest('/upload', {
        method: 'POST',
        body: JSON.stringify(uploadData),
      });
      return result;
    } catch (error) {
      console.error('Error uploading media:', error);
      throw error;
    }
  }

  // Validate platform availability
  validatePlatforms(platforms: string[]): { valid: string[], invalid: string[] } {
    const supportedPlatforms = [
      'facebook', 'instagram', 'twitter', 'linkedin', 
      'tiktok', 'youtube', 'pinterest', 'reddit', 'gmb'
    ];
    
    const valid = platforms.filter(platform => 
      supportedPlatforms.includes(platform.toLowerCase())
    );
    
    const invalid = platforms.filter(platform => 
      !supportedPlatforms.includes(platform.toLowerCase())
    );
    
    return { valid, invalid };
  }

  // Generate platform-specific content optimizations
  optimizeContentForPlatform(content: string, platform: string): string {
    const platformOptimizations: Record<string, (content: string) => string> = {
      twitter: (content) => {
        // Truncate to Twitter's character limit
        return content.length > 280 ? content.substring(0, 277) + '...' : content;
      },
      linkedin: (content) => {
        // Add professional tone suggestions
        return content;
      },
      instagram: (content) => {
        // Suggest hashtag placement
        return content;
      },
      facebook: (content) => {
        // Optimize for engagement
        return content;
      }
    };

    const optimizer = platformOptimizations[platform.toLowerCase()];
    return optimizer ? optimizer(content) : content;
  }
}

export const ayrshareService = new AyrshareService();

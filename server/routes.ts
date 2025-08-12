import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertPostSchema, insertContentSuggestionSchema, insertSocialAccountSchema } from "@shared/schema";
import { ayrshareService } from "./services/ayrshare.js";
import { geminiService } from "./services/gemini.js";
import { mobileAnalyticsService } from "./services/mobileAnalytics.js";
import { z } from "zod";

// Subscription tiers and limits
const SUBSCRIPTION_LIMITS = {
  starter: { monthlyPosts: 50, aiCredits: 100, accounts: 3 },
  professional: { monthlyPosts: 500, aiCredits: 1000, accounts: 10 },
  enterprise: { monthlyPosts: 2000, aiCredits: 5000, accounts: -1 }, // unlimited
  agency: { monthlyPosts: 10000, aiCredits: -1, accounts: -1 }, // unlimited
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Dashboard stats
  app.get('/api/dashboard/stats', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const posts = await storage.getPosts(userId, 30);
      const socialAccounts = await storage.getSocialAccounts(userId);

      // Calculate analytics for last 30 days
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      const analytics = await storage.getAnalytics(userId, thirtyDaysAgo, new Date());

      const totalEngagement = analytics.reduce((sum, a) => sum + (a.engagements || 0), 0);
      const totalFollowers = socialAccounts.reduce((sum, acc) => sum + (acc.followerCount || 0), 0);

      res.json({
        totalPosts: posts.length,
        totalEngagement,
        totalFollowers,
        aiCredits: SUBSCRIPTION_LIMITS[user.subscriptionTier as keyof typeof SUBSCRIPTION_LIMITS]?.aiCredits - (user.aiCreditsUsed || 0),
        monthlyPostsUsed: user.monthlyPostsUsed || 0,
        monthlyPostsLimit: SUBSCRIPTION_LIMITS[user.subscriptionTier as keyof typeof SUBSCRIPTION_LIMITS]?.monthlyPosts,
        connectedAccounts: socialAccounts.length
      });
    } catch (error) {
      console.error("Error fetching dashboard stats:", error);
      res.status(500).json({ message: "Failed to fetch dashboard stats" });
    }
  });

  // Social accounts
  app.get('/api/social-accounts', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const accounts = await storage.getSocialAccounts(userId);
      res.json(accounts);
    } catch (error) {
      console.error("Error fetching social accounts:", error);
      res.status(500).json({ message: "Failed to fetch social accounts" });
    }
  });

  app.post('/api/social-accounts', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // Check account limits
      const currentAccounts = await storage.getSocialAccounts(userId);
      const accountLimit = SUBSCRIPTION_LIMITS[user.subscriptionTier as keyof typeof SUBSCRIPTION_LIMITS]?.accounts;
      if (accountLimit !== -1 && currentAccounts.length >= accountLimit) {
        return res.status(400).json({ message: "Account limit reached for your subscription tier" });
      }

      const accountData = insertSocialAccountSchema.parse({ ...req.body, userId });
      const account = await storage.createSocialAccount(accountData);
      res.json(account);
    } catch (error) {
      console.error("Error creating social account:", error);
      res.status(500).json({ message: "Failed to create social account" });
    }
  });

  // Posts
  app.get('/api/posts', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 50;
      const posts = await storage.getPosts(userId, limit);
      res.json(posts);
    } catch (error) {
      console.error("Error fetching posts:", error);
      res.status(500).json({ message: "Failed to fetch posts" });
    }
  });

  app.get('/api/posts/scheduled', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const posts = await storage.getScheduledPosts(userId);
      res.json(posts);
    } catch (error) {
      console.error("Error fetching scheduled posts:", error);
      res.status(500).json({ message: "Failed to fetch scheduled posts" });
    }
  });

  app.post('/api/posts', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // Check monthly post limits
      const postLimit = SUBSCRIPTION_LIMITS[user.subscriptionTier as keyof typeof SUBSCRIPTION_LIMITS]?.monthlyPosts;
      if (postLimit !== -1 && (user.monthlyPostsUsed || 0) >= postLimit) {
        return res.status(400).json({ message: "Monthly post limit reached for your subscription tier" });
      }

      const postData = insertPostSchema.parse({ ...req.body, userId });
      const post = await storage.createPost(postData);

      // If publishing immediately, use Ayrshare
      if (postData.status === 'published') {
        try {
          await ayrshareService.publishPost(post);
          await storage.updateUserUsage(userId, (user.monthlyPostsUsed || 0) + 1, (user.aiCreditsUsed || 0));
        } catch (error) {
          console.error("Error publishing to social media:", error);
          await storage.updatePost(post.id, { status: 'failed' });
        }
      }

      res.json(post);
    } catch (error) {
      console.error("Error creating post:", error);
      res.status(500).json({ message: "Failed to create post" });
    }
  });

  app.put('/api/posts/:id', isAuthenticated, async (req: any, res) => {
    try {
      const postId = req.params.id;
      const updates = req.body;
      const post = await storage.updatePost(postId, updates);
      res.json(post);
    } catch (error) {
      console.error("Error updating post:", error);
      res.status(500).json({ message: "Failed to update post" });
    }
  });

  app.delete('/api/posts/:id', isAuthenticated, async (req: any, res) => {
    try {
      const postId = req.params.id;
      await storage.deletePost(postId);
      res.json({ message: "Post deleted successfully" });
    } catch (error) {
      console.error("Error deleting post:", error);
      res.status(500).json({ message: "Failed to delete post" });
    }
  });

  // AI Content Generation
  app.post('/api/ai/generate-content', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // Check AI credits
      const creditLimit = SUBSCRIPTION_LIMITS[user.subscriptionTier as keyof typeof SUBSCRIPTION_LIMITS]?.aiCredits;
      if (creditLimit !== -1 && (user.aiCreditsUsed || 0) >= creditLimit) {
        return res.status(400).json({ message: "AI credits limit reached for your subscription tier" });
      }

      const { topic, platforms, tone } = req.body;
      if (!topic) {
        return res.status(400).json({ message: "Topic is required" });
      }

      const content = await geminiService.generateContent(topic, platforms, tone);

      // Save as suggestion
      const suggestion = await storage.createContentSuggestion({
        userId,
        topic,
        content,
        platforms,
        tone,
      });

      // Update AI credits usage
      await storage.updateUserUsage(userId, user.monthlyPostsUsed || 0, (user.aiCreditsUsed || 0) + 1);

      res.json({ content, suggestionId: suggestion.id });
    } catch (error) {
      console.error("Error generating content:", error);
      res.status(500).json({ message: "Failed to generate content" });
    }
  });

  // Content suggestions
  app.get('/api/content-suggestions', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const suggestions = await storage.getContentSuggestions(userId);
      res.json(suggestions);
    } catch (error) {
      console.error("Error fetching content suggestions:", error);
      res.status(500).json({ message: "Failed to fetch content suggestions" });
    }
  });

  // Analytics
  app.get("/api/analytics", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { startDate, endDate } = req.query;

      const start = startDate ? new Date(startDate as string) : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
      const end = endDate ? new Date(endDate as string) : new Date();

      const analytics = await storage.getAnalytics(userId, start, end);
      res.json(analytics);
    } catch (error) {
      console.error("Error fetching analytics:", error);
      res.status(500).json({ message: "Failed to fetch analytics" });
    }
  });

  // Mobile tracking endpoints
  app.post("/api/mobile/metrics", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { mobileAnalyticsService } = await import("./services/mobileAnalytics");
      await mobileAnalyticsService.trackMobileMetrics({
        ...req.body,
        userId: userId
      });
      res.json({ success: true });
    } catch (error) {
      console.error("Error tracking mobile metrics:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/mobile/interaction", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { mobileAnalyticsService } = await import("./services/mobileAnalytics");
      await mobileAnalyticsService.trackMobileInteraction({
        ...req.body,
        userId: userId
      });
      res.json({ success: true });
    } catch (error) {
      console.error("Error tracking mobile interaction:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/mobile/analytics", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { mobileAnalyticsService } = await import("./services/mobileAnalytics");
      const timeRange = req.query.timeRange as 'day' | 'week' | 'month' || 'week';
      const analytics = await mobileAnalyticsService.getMobileAnalytics(
        userId, 
        timeRange
      );
      res.json(analytics);
    } catch (error) {
      console.error("Error getting mobile analytics:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Lighthouse performance audit endpoint
  app.post("/api/lighthouse/audit", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { lighthouseService } = await import("./services/lighthouse");
      const { url } = req.body;

      if (!url) {
        return res.status(400).json({ error: "URL is required" });
      }

      const results = await lighthouseService.scheduledAudit(url);
      res.json(results);
    } catch (error) {
      console.error("Error running Lighthouse audit:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
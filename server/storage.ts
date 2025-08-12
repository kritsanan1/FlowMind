import {
  users,
  socialAccounts,
  posts,
  contentSuggestions,
  analytics,
  campaigns,
  contentStrategies,
  subscriptionPlans,
  userSessions,
  auditLogs,
  type User,
  type UpsertUser,
  type SocialAccount,
  type InsertSocialAccount,
  type Post,
  type InsertPost,
  type ContentSuggestion,
  type InsertContentSuggestion,
  type Analytics,
  type InsertAnalytics,
  type Campaign,
  type InsertCampaign,
  type ContentStrategy,
  type InsertContentStrategy,
  type SubscriptionPlan,
  type UserSession,
  type InsertUserSession,
  type InsertAuditLog,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, gte, lte } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserUsage(userId: string, postsUsed: number, aiCreditsUsed: number): Promise<void>;
  updateUserProfile(userId: string, profileData: {
    displayName?: string;
    bio?: string;
    businessType?: string;
    goals?: string;
    preferredPlatforms?: string;
    onboardingCompleted?: boolean;
    onboardingCompletedAt?: Date;
  }): Promise<void>;
  updateUserSubscription(userId: string, newTier: string): Promise<void>;

  // Social accounts
  getSocialAccounts(userId: string): Promise<SocialAccount[]>;
  createSocialAccount(account: InsertSocialAccount): Promise<SocialAccount>;
  updateSocialAccount(id: string, updates: Partial<SocialAccount>): Promise<SocialAccount>;
  deleteSocialAccount(id: string): Promise<void>;

  // Posts
  getPosts(userId: string, limit?: number): Promise<Post[]>;
  getPost(id: string): Promise<Post | undefined>;
  createPost(post: InsertPost): Promise<Post>;
  updatePost(id: string, updates: Partial<Post>): Promise<Post>;
  deletePost(id: string): Promise<void>;
  getScheduledPosts(userId: string): Promise<Post[]>;

  // Content suggestions
  getContentSuggestions(userId: string, limit?: number): Promise<ContentSuggestion[]>;
  createContentSuggestion(suggestion: InsertContentSuggestion): Promise<ContentSuggestion>;
  markSuggestionAsUsed(id: string): Promise<void>;

  // Analytics
  getAnalytics(userId: string, startDate: Date, endDate: Date): Promise<Analytics[]>;
  createAnalytics(analytics: InsertAnalytics): Promise<Analytics>;

  // Campaigns
  getCampaigns(userId: string): Promise<Campaign[]>;
  getCampaign(id: string): Promise<Campaign | undefined>;
  createCampaign(campaign: InsertCampaign): Promise<Campaign>;
  updateCampaign(id: string, updates: Partial<Campaign>): Promise<Campaign>;
  deleteCampaign(id: string): Promise<void>;

  // Content Strategies
  getContentStrategies(userId: string, campaignId?: string): Promise<ContentStrategy[]>;
  createContentStrategy(strategy: InsertContentStrategy): Promise<ContentStrategy>;
  updateContentStrategy(id: string, updates: Partial<ContentStrategy>): Promise<ContentStrategy>;
  deleteContentStrategy(id: string): Promise<void>;

  // Subscription Plans
  getSubscriptionPlans(): Promise<SubscriptionPlan[]>;
  getSubscriptionPlan(id: string): Promise<SubscriptionPlan | undefined>;

  // Audit Logging
  createAuditLog(log: InsertAuditLog): Promise<void>;
  getUserSessions(userId: string, limit?: number): Promise<UserSession[]>;
  createUserSession(session: InsertUserSession): Promise<UserSession>;
  endUserSession(sessionId: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUserUsage(userId: string, postsUsed: number, aiCreditsUsed: number): Promise<void> {
    await db
      .update(users)
      .set({ 
        monthlyPostsUsed: postsUsed,
        aiCreditsUsed: aiCreditsUsed,
        updatedAt: new Date()
      })
      .where(eq(users.id, userId));
  }

  async updateUserProfile(userId: string, profileData: {
    displayName?: string;
    bio?: string;
    businessType?: string;
    goals?: string;
    preferredPlatforms?: string;
    onboardingCompleted?: boolean;
    onboardingCompletedAt?: Date;
  }) {
    await db.update(users)
      .set(profileData)
      .where(eq(users.id, userId));
  }

  async updateUserSubscription(userId: string, newTier: string) {
    await db.update(users)
      .set({ 
        subscriptionTier: newTier,
        monthlyPostsUsed: 0, // Reset usage on tier change
        aiCreditsUsed: 0
      })
      .where(eq(users.id, userId));
  }

  // Social accounts
  async getSocialAccounts(userId: string): Promise<SocialAccount[]> {
    return await db
      .select()
      .from(socialAccounts)
      .where(eq(socialAccounts.userId, userId))
      .orderBy(desc(socialAccounts.createdAt));
  }

  async createSocialAccount(account: InsertSocialAccount): Promise<SocialAccount> {
    const [newAccount] = await db
      .insert(socialAccounts)
      .values(account)
      .returning();
    return newAccount;
  }

  async updateSocialAccount(id: string, updates: Partial<SocialAccount>): Promise<SocialAccount> {
    const [updated] = await db
      .update(socialAccounts)
      .set(updates)
      .where(eq(socialAccounts.id, id))
      .returning();
    return updated;
  }

  async deleteSocialAccount(id: string): Promise<void> {
    await db.delete(socialAccounts).where(eq(socialAccounts.id, id));
  }

  // Posts
  async getPosts(userId: string, limit = 50): Promise<Post[]> {
    return await db
      .select()
      .from(posts)
      .where(eq(posts.userId, userId))
      .orderBy(desc(posts.createdAt))
      .limit(limit);
  }

  async getPost(id: string): Promise<Post | undefined> {
    const [post] = await db.select().from(posts).where(eq(posts.id, id));
    return post;
  }

  async createPost(post: InsertPost): Promise<Post> {
    const [newPost] = await db.insert(posts).values(post).returning();
    return newPost;
  }

  async updatePost(id: string, updates: Partial<Post>): Promise<Post> {
    const [updated] = await db
      .update(posts)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(posts.id, id))
      .returning();
    return updated;
  }



  // Campaign operations
  async getCampaigns(userId: string): Promise<Campaign[]> {
    return await db.select().from(campaigns).where(eq(campaigns.userId, userId)).orderBy(desc(campaigns.createdAt));
  }

  async getCampaign(id: string): Promise<Campaign | undefined> {
    const [campaign] = await db.select().from(campaigns).where(eq(campaigns.id, id));
    return campaign;
  }

  async createCampaign(campaignData: InsertCampaign): Promise<Campaign> {
    const [campaign] = await db.insert(campaigns).values(campaignData).returning();
    return campaign;
  }

  async updateCampaign(id: string, updates: Partial<Campaign>): Promise<Campaign> {
    const [campaign] = await db.update(campaigns)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(campaigns.id, id))
      .returning();
    return campaign;
  }

  async deleteCampaign(id: string): Promise<void> {
    await db.delete(campaigns).where(eq(campaigns.id, id));
  }

  // Content Strategy operations
  async getContentStrategies(userId: string, campaignId?: string): Promise<ContentStrategy[]> {
    let query = db.select().from(contentStrategies).where(eq(contentStrategies.userId, userId));
    
    if (campaignId) {
      query = query.where(eq(contentStrategies.campaignId, campaignId));
    }
    
    return await query.orderBy(desc(contentStrategies.createdAt));
  }

  async createContentStrategy(strategyData: InsertContentStrategy): Promise<ContentStrategy> {
    const [strategy] = await db.insert(contentStrategies).values(strategyData).returning();
    return strategy;
  }

  async updateContentStrategy(id: string, updates: Partial<ContentStrategy>): Promise<ContentStrategy> {
    const [strategy] = await db.update(contentStrategies)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(contentStrategies.id, id))
      .returning();
    return strategy;
  }

  async deleteContentStrategy(id: string): Promise<void> {
    await db.delete(contentStrategies).where(eq(contentStrategies.id, id));
  }

  // Subscription Plans
  async getSubscriptionPlans(): Promise<SubscriptionPlan[]> {
    return await db.select().from(subscriptionPlans)
      .where(eq(subscriptionPlans.isActive, true))
      .orderBy(subscriptionPlans.sortOrder);
  }

  async getSubscriptionPlan(id: string): Promise<SubscriptionPlan | undefined> {
    const [plan] = await db.select().from(subscriptionPlans).where(eq(subscriptionPlans.id, id));
    return plan;
  }

  // Audit Logging
  async createAuditLog(logData: InsertAuditLog): Promise<void> {
    await db.insert(auditLogs).values(logData);
  }

  async getUserSessions(userId: string, limit: number = 50): Promise<UserSession[]> {
    return await db.select().from(userSessions)
      .where(eq(userSessions.userId, userId))
      .orderBy(desc(userSessions.sessionStart))
      .limit(limit);
  }

  async createUserSession(sessionData: InsertUserSession): Promise<UserSession> {
    const [session] = await db.insert(userSessions).values(sessionData).returning();
    return session;
  }

  async endUserSession(sessionId: string): Promise<void> {
    await db.update(userSessions)
      .set({ sessionEnd: new Date() })
      .where(eq(userSessions.id, sessionId));
  }

  async deletePost(id: string): Promise<void> {
    await db.delete(posts).where(eq(posts.id, id));
  }

  async getScheduledPosts(userId: string): Promise<Post[]> {
    return await db
      .select()
      .from(posts)
      .where(
        and(
          eq(posts.userId, userId),
          eq(posts.status, "scheduled")
        )
      )
      .orderBy(posts.scheduledAt);
  }

  // Content suggestions
  async getContentSuggestions(userId: string, limit = 10): Promise<ContentSuggestion[]> {
    return await db
      .select()
      .from(contentSuggestions)
      .where(
        and(
          eq(contentSuggestions.userId, userId),
          eq(contentSuggestions.isUsed, false)
        )
      )
      .orderBy(desc(contentSuggestions.createdAt))
      .limit(limit);
  }

  async createContentSuggestion(suggestion: InsertContentSuggestion): Promise<ContentSuggestion> {
    const [newSuggestion] = await db
      .insert(contentSuggestions)
      .values(suggestion)
      .returning();
    return newSuggestion;
  }

  async markSuggestionAsUsed(id: string): Promise<void> {
    await db
      .update(contentSuggestions)
      .set({ isUsed: true })
      .where(eq(contentSuggestions.id, id));
  }

  // Analytics
  async getAnalytics(userId: string, startDate: Date, endDate: Date): Promise<Analytics[]> {
    return await db
      .select()
      .from(analytics)
      .where(
        and(
          eq(analytics.userId, userId),
          gte(analytics.date, startDate),
          lte(analytics.date, endDate)
        )
      )
      .orderBy(analytics.date);
  }

  async createAnalytics(analyticsData: InsertAnalytics): Promise<Analytics> {
    const [newAnalytics] = await db
      .insert(analytics)
      .values(analyticsData)
      .returning();
    return newAnalytics;
  }
}

export const storage = new DatabaseStorage();
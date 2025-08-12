import { sql } from "drizzle-orm";
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  integer,
  boolean,
  decimal, // Added decimal for price
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)]
);

// User storage table for Replit Auth
export const users = pgTable("users", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  displayName: varchar("display_name"),
  bio: text("bio"),
  businessType: varchar("business_type"),
  goals: jsonb("goals"), // Array of user goals
  preferredPlatforms: jsonb("preferred_platforms"), // Array of platform preferences
  subscriptionTier: varchar("subscription_tier").default("starter"),
  subscriptionStatus: varchar("subscription_status").default("active"),
  stripeCustomerId: varchar("stripe_customer_id"),
  stripeSubscriptionId: varchar("stripe_subscription_id"),
  monthlyPostsUsed: integer("monthly_posts_used").default(0),
  aiCreditsUsed: integer("ai_credits_used").default(0),
  lastResetDate: timestamp("last_reset_date").defaultNow(),
  onboardingCompleted: boolean("onboarding_completed").default(false),
  onboardingCompletedAt: timestamp("onboarding_completed_at"),
  lastLoginAt: timestamp("last_login_at"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Campaigns table for organizing content strategies (moved up)
export const campaigns = pgTable("campaigns", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, {
    onDelete: "cascade",
  }),
  name: varchar("name").notNull(),
  description: text("description"),
  status: varchar("status").default("draft"), // draft, active, paused, completed
  startDate: timestamp("start_date"),
  endDate: timestamp("end_date"),
  targetAudience: jsonb("target_audience"),
  goals: jsonb("goals"), // Campaign objectives
  budget: integer("budget"), // Budget in cents
  platforms: jsonb("platforms"), // Target platforms
  tags: jsonb("tags"), // Campaign tags
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Content strategies table (moved up)
export const contentStrategies = pgTable("content_strategies", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, {
    onDelete: "cascade",
  }),
  campaignId: varchar("campaign_id").references(() => campaigns.id, {
    onDelete: "cascade",
  }),
  name: varchar("name").notNull(),
  description: text("description"),
  contentType: varchar("content_type"), // video, image, text, story, reel
  tone: varchar("tone"), // professional, casual, humorous, educational
  keywords: jsonb("keywords"), // SEO keywords
  hashtags: jsonb("hashtags"), // Recommended hashtags
  postingSchedule: jsonb("posting_schedule"), // When to post
  isTemplate: boolean("is_template").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// User sessions for audit and analytics (moved up)
export const userSessions = pgTable("user_sessions", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, {
    onDelete: "cascade",
  }),
  sessionStart: timestamp("session_start").defaultNow(),
  sessionEnd: timestamp("session_end"),
  ipAddress: varchar("ip_address"),
  userAgent: text("user_agent"),
  country: varchar("country"),
  city: varchar("city"),
  device: varchar("device"), // mobile, desktop, tablet
  browser: varchar("browser"),
  actionsCount: integer("actions_count").default(0),
});

// Audit logs for security and compliance (moved up)
export const auditLogs = pgTable("audit_logs", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  action: varchar("action").notNull(), // login, post_created, account_connected, etc.
  resourceType: varchar("resource_type"), // user, post, campaign, etc.
  resourceId: varchar("resource_id"),
  details: jsonb("details"), // Additional context
  ipAddress: varchar("ip_address"),
  userAgent: text("user_agent"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Social media accounts connected by users
export const socialAccounts = pgTable("social_accounts", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  platform: varchar("platform").notNull(), // facebook, instagram, linkedin, twitter, etc.
  accountId: varchar("account_id").notNull(),
  accountName: varchar("account_name").notNull(),
  accountHandle: varchar("account_handle"),
  followerCount: integer("follower_count").default(0),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  isActive: boolean("is_active").default(true),
  lastSyncAt: timestamp("last_sync_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Posts created by users
export const posts = pgTable("posts", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, {
    onDelete: "cascade",
  }),
  campaignId: varchar("campaign_id").references(() => campaigns.id, {
    onDelete: "set null",
  }),
  contentStrategyId: varchar("content_strategy_id").references(
    () => contentStrategies.id,
    { onDelete: "set null" }
  ),
  title: varchar("title"),
  content: text("content").notNull(),
  imageUrl: varchar("image_url"),
  videoUrl: varchar("video_url"),
  mediaUrls: jsonb("media_urls"), // Array of media URLs
  status: varchar("status").default("draft"), // draft, scheduled, published, failed
  scheduledAt: timestamp("scheduled_at"),
  publishedAt: timestamp("published_at"),
  platforms: jsonb("platforms"), // array of platform objects with account IDs
  hashtags: jsonb("hashtags"), // Used hashtags
  aiGenerated: boolean("ai_generated").default(false),
  aiPrompt: text("ai_prompt"), // Original AI prompt
  engagement: jsonb("engagement"), // likes, comments, shares per platform
  reach: integer("reach").default(0),
  impressions: integer("impressions").default(0),
  clicks: integer("clicks").default(0),
  saves: integer("saves").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Content suggestions generated by AI
export const contentSuggestions = pgTable("content_suggestions", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  topic: varchar("topic").notNull(),
  content: text("content").notNull(),
  platforms: jsonb("platforms"), // suggested platforms
  tone: varchar("tone"),
  isUsed: boolean("is_used").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Analytics data
export const analytics = pgTable("analytics", {
  id: varchar("id")
    .primaryKey()
    .default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  postId: varchar("post_id").references(() => posts.id),
  platform: varchar("platform").notNull(),
  date: timestamp("date").notNull(),
  impressions: integer("impressions").default(0),
  engagements: integer("engagements").default(0),
  clicks: integer("clicks").default(0),
  shares: integer("shares").default(0),
  likes: integer("likes").default(0),
  comments: integer("comments").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

// Subscription plans table
export const subscriptionPlans = pgTable("subscription_plans", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  currency: text("currency").default("USD"),
  interval: text("interval").notNull(), // 'month' or 'year'
  features: jsonb("features").default([]),
  maxPosts: integer("max_posts").default(10),
  maxAiCredits: integer("max_ai_credits").default(100),
  maxSocialAccounts: integer("max_social_accounts").default(3),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Schema types
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

// Insert schemas and types (now placed after all table definitions)
export const insertSubscriptionPlanSchema =
  createInsertSchema(subscriptionPlans);
export type InsertSubscriptionPlan = z.infer<
  typeof insertSubscriptionPlanSchema
>;
export type SubscriptionPlan = typeof subscriptionPlans.$inferSelect;

export const insertCampaignSchema = createInsertSchema(campaigns).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
export type InsertCampaign = z.infer<typeof insertCampaignSchema>;
export type Campaign = typeof campaigns.$inferSelect;

export const insertContentStrategySchema = createInsertSchema(
  contentStrategies
).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
export type InsertContentStrategy = z.infer<typeof insertContentStrategySchema>;
export type ContentStrategy = typeof contentStrategies.$inferSelect;

export const insertUserSessionSchema = createInsertSchema(userSessions).omit({
  id: true,
});
export type InsertUserSession = z.infer<typeof insertUserSessionSchema>;
export type UserSession = typeof userSessions.$inferSelect;

export const insertAuditLogSchema = createInsertSchema(auditLogs).omit({
  id: true,
  createdAt: true,
});
export type InsertAuditLog = z.infer<typeof insertAuditLogSchema>;
export type AuditLog = typeof auditLogs.$inferSelect;

export const insertSocialAccountSchema = createInsertSchema(
  socialAccounts
).omit({
  id: true,
  createdAt: true,
});
export type InsertSocialAccount = z.infer<typeof insertSocialAccountSchema>;
export type SocialAccount = typeof socialAccounts.$inferSelect;

export const insertPostSchema = createInsertSchema(posts).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
export type InsertPost = z.infer<typeof insertPostSchema>;
export type Post = typeof posts.$inferSelect;

export const insertContentSuggestionSchema = createInsertSchema(
  contentSuggestions
).omit({
  id: true,
  createdAt: true,
});
export type InsertContentSuggestion = z.infer<
  typeof insertContentSuggestionSchema
>;
export type ContentSuggestion = typeof contentSuggestions.$inferSelect;

export const insertAnalyticsSchema = createInsertSchema(analytics).omit({
  id: true,
  createdAt: true,
});
export type InsertAnalytics = z.infer<typeof insertAnalyticsSchema>;
export type Analytics = typeof analytics.$inferSelect;

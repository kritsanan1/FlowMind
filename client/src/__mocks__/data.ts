
export const mockUser = {
  id: 'test-user-1',
  email: 'test@example.com',
  username: 'testuser',
  displayName: 'Test User',
  subscriptionPlan: 'pro',
  subscriptionStatus: 'active'
};

export const mockSocialAccounts = [
  {
    id: '1',
    platform: 'facebook',
    username: 'testuser',
    isActive: true,
    connectedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    platform: 'twitter', 
    username: 'testuser2',
    isActive: true,
    connectedAt: '2024-01-20T14:30:00Z'
  },
  {
    id: '3',
    platform: 'instagram',
    username: 'testuser3',
    isActive: false,
    connectedAt: '2024-01-25T09:15:00Z'
  }
];

export const mockPosts = [
  {
    id: '1',
    content: 'Test post content',
    platforms: ['facebook', 'twitter'],
    status: 'published',
    scheduledAt: '2024-01-30T12:00:00Z',
    publishedAt: '2024-01-30T12:00:00Z',
    createdAt: '2024-01-29T10:00:00Z'
  },
  {
    id: '2',
    content: 'Scheduled post content',
    platforms: ['instagram'],
    status: 'scheduled',
    scheduledAt: '2024-02-01T15:00:00Z',
    createdAt: '2024-01-30T11:00:00Z'
  }
];

export const mockAnalytics = {
  totalPosts: 25,
  totalEngagement: 1250,
  avgEngagementRate: 4.2,
  topPerformingPost: {
    id: '1',
    content: 'Best performing post',
    engagement: 150
  },
  platformMetrics: [
    { platform: 'facebook', posts: 10, engagement: 500 },
    { platform: 'twitter', posts: 8, engagement: 320 },
    { platform: 'instagram', posts: 7, engagement: 430 }
  ]
};

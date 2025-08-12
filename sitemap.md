
# Site Navigation Map

## Application Structure Overview

1FLOW.CSM follows a single-page application (SPA) architecture with client-side routing. The application has two main user states: **Unauthenticated** and **Authenticated**.

## Public Routes (Unauthenticated Users)

### `/` - Landing Page
- **Purpose**: Marketing homepage and user authentication
- **Components**: Hero section, features, pricing, authentication buttons
- **Actions**: Login via Replit Auth, view pricing plans, learn about features
- **Navigation**: Login button redirects to `/api/login`

## Authenticated Routes (Logged-in Users)

### `/` - Dashboard (Default)
- **Purpose**: Main application dashboard with overview statistics
- **Components**: Stats cards, performance charts, recent activity, upcoming posts
- **Key Metrics**: Total posts, engagement, followers, AI credits, monthly usage
- **Actions**: Quick navigation to other features, view performance trends

### `/compose` - Content Creation
- **Purpose**: Create and publish social media content
- **Components**: Text editor, platform selector, media upload, AI assistance
- **Features**: 
  - Multi-platform content composition
  - AI-powered content generation
  - Media attachment support
  - Hashtag suggestions
  - Preview for different platforms
- **Actions**: Save draft, schedule post, publish immediately

### `/schedule` - Post Scheduling
- **Purpose**: View and manage scheduled social media posts
- **Components**: Calendar view, post queue, scheduling controls
- **Features**:
  - Calendar interface with scheduled posts
  - Drag-and-drop rescheduling
  - Bulk scheduling operations
  - Time zone management
- **Actions**: Edit scheduled posts, reschedule, cancel, duplicate

### `/analytics` - Performance Analytics
- **Purpose**: Track social media performance and engagement metrics
- **Components**: Charts, engagement metrics, platform breakdowns, date filters
- **Features**:
  - Cross-platform analytics
  - Engagement tracking (likes, shares, comments)
  - Follower growth metrics
  - Performance comparisons
  - Export capabilities
- **Actions**: Filter by date range, export data, drill down into specific posts

### `/accounts` - Social Media Accounts
- **Purpose**: Manage connected social media platform accounts
- **Components**: Account list, connection status, platform-specific settings
- **Features**:
  - Connect/disconnect social accounts
  - View account status and permissions
  - Platform-specific configuration
  - Account health monitoring
- **Supported Platforms**: Facebook, Instagram, LinkedIn, Twitter/X, TikTok, YouTube, Pinterest, Reddit
- **Actions**: Add account, remove account, refresh tokens, view permissions

### `/ai-assistant` - AI Content Assistant
- **Purpose**: AI-powered content generation and optimization
- **Components**: Content generator, suggestion history, optimization tools
- **Features**:
  - Multi-platform content generation
  - Tone and style customization
  - Content optimization suggestions
  - Hashtag generation
  - Content calendar integration
- **Actions**: Generate content, save suggestions, optimize existing content, apply to posts

## API Endpoints Structure

### Authentication Routes
- `GET /api/login` - Initiate OAuth login
- `GET /api/callback` - OAuth callback handler
- `GET /api/auth/user` - Get current user info
- `POST /api/logout` - User logout

### Dashboard Routes
- `GET /api/dashboard/stats` - Dashboard statistics

### Content Management Routes
- `GET /api/posts` - Get user posts
- `GET /api/posts/scheduled` - Get scheduled posts
- `POST /api/posts` - Create new post
- `PUT /api/posts/:id` - Update existing post
- `DELETE /api/posts/:id` - Delete post

### Social Media Integration
- `GET /api/social-accounts` - Get connected accounts
- `POST /api/social-accounts` - Connect new account
- `DELETE /api/social-accounts/:id` - Disconnect account

### AI Integration
- `POST /api/ai/generate-content` - Generate AI content
- `GET /api/content-suggestions` - Get content suggestions

### Analytics Routes
- `GET /api/analytics` - Get analytics data

## User Journey Mapping

### New User Onboarding
1. **Landing Page** (`/`) - Learn about features
2. **Authentication** (`/api/login`) - Sign in with Replit
3. **Dashboard** (`/`) - See welcome message and empty state
4. **Account Connection** (`/accounts`) - Connect first social media account
5. **First Post** (`/compose`) - Create and publish first content
6. **Schedule Content** (`/schedule`) - Plan future posts
7. **View Analytics** (`/analytics`) - Monitor performance

### Daily User Workflow
1. **Dashboard** (`/`) - Check overview and performance
2. **AI Assistant** (`/ai-assistant`) - Generate content ideas
3. **Compose** (`/compose`) - Create new posts
4. **Schedule** (`/schedule`) - Plan content calendar
5. **Analytics** (`/analytics`) - Review performance metrics

### Content Creator Workflow
1. **AI Assistant** (`/ai-assistant`) - Brainstorm content topics
2. **Compose** (`/compose`) - Create multiple posts
3. **Schedule** (`/schedule`) - Plan posting times across platforms
4. **Analytics** (`/analytics`) - Analyze what content performs best
5. **Dashboard** (`/`) - Monitor overall account health

## Navigation Patterns

### Primary Navigation (Sidebar)
- Dashboard (Home icon)
- Compose (Edit icon)
- Schedule (Calendar icon)
- Analytics (Chart icon)
- Accounts (Users icon)
- AI Assistant (Sparkles icon)

### Secondary Navigation
- User profile dropdown (top-right)
- Settings and preferences
- Help and documentation
- Logout option

### Mobile Navigation
- Collapsible hamburger menu
- Bottom tab bar for primary actions
- Swipe gestures for common actions

## Route Guards and Permissions

### Public Routes
- No authentication required
- Redirect authenticated users to dashboard

### Protected Routes
- Require valid authentication session
- Redirect unauthenticated users to landing page

### Subscription-Based Features
- AI Assistant: Limited by AI credits
- Post Creation: Limited by monthly post quota
- Account Connections: Limited by subscription tier

## Error Pages and Edge Cases

### `/404` - Not Found
- **Purpose**: Handle unknown routes
- **Component**: NotFound component
- **Actions**: Navigate back to dashboard, search functionality

### Authentication Errors
- Invalid session handling
- OAuth callback errors
- Token expiration management

### Network Errors
- Offline state handling
- API timeout management
- Retry mechanisms

## SEO and Meta Information

### Landing Page
- Title: "1FLOW.CSM - AI-Powered Social Media Management"
- Description: "Streamline your social media presence with AI-generated content and automated publishing"

### Application Pages
- Dynamic titles based on current section
- No-index meta tags for authenticated pages
- Open Graph tags for sharing

## Accessibility Navigation

### Keyboard Navigation
- Tab order follows logical flow
- Skip links for main content
- ARIA labels for all interactive elements

### Screen Reader Support
- Semantic HTML structure
- ARIA landmarks and roles
- Alt text for images and icons

### Mobile Accessibility
- Touch target sizes (minimum 44px)
- Gesture alternatives
- Voice-over compatibility

## Performance Considerations

### Route-Based Code Splitting
- Each major route loads independently
- Lazy loading for less frequently used components
- Prefetching for likely next routes

### Caching Strategy
- API responses cached with TanStack Query
- Static assets cached by service worker
- User preferences stored locally

This navigation structure provides a comprehensive view of how users interact with the 1FLOW.CSM application, from initial discovery through daily usage patterns.

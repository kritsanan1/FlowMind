
# 1FLOW.CSM - Cross-Platform Social Media Management

A comprehensive social media management application that combines AI-powered content generation with automated publishing capabilities. Built with React, Express.js, and PostgreSQL, featuring Google Gemini AI integration and multi-platform social media distribution through Ayrshare APIs.

## 🚀 Features

- **AI-Powered Content Generation**: Google Gemini AI for intelligent content creation
- **Multi-Platform Publishing**: Automated posting to Facebook, Instagram, LinkedIn, Twitter/X, TikTok, YouTube, Pinterest, and Reddit
- **Advanced Scheduling**: Time-based content scheduling with queue management
- **Analytics Dashboard**: Cross-platform engagement tracking and reporting
- **Subscription Tiers**: Starter, Professional, Enterprise, and Agency plans
- **Real-time Updates**: WebSocket integration for live notifications
- **Responsive Design**: Mobile-first UI with dark mode support

## 🏗️ Technical Architecture

### Frontend
- **Framework**: React 18 with TypeScript and Vite
- **UI Components**: shadcn/ui component library built on Radix UI
- **Styling**: Tailwind CSS with custom design tokens
- **State Management**: TanStack Query for server state
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation

### Backend
- **Runtime**: Node.js with Express.js framework
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: Replit Auth with OpenID Connect
- **AI Integration**: Google Gemini AI
- **Social Media**: Ayrshare API for multi-platform publishing

## 📋 Technical Requirements

### Development Environment
- **Node.js**: Version 20.x or higher
- **npm**: Version 10.x or higher
- **PostgreSQL**: Version 16.x (provided by Replit/Neon)
- **TypeScript**: Version 5.6.x
- **Vite**: Version 5.4.x

### System Dependencies
- Modern web browser with ES2022 support
- Internet connection for external API integrations
- Git for version control

## 🔧 Environment Variables

Create a `.env` file in the project root with the following variables:

```bash
# Database Configuration
DATABASE_URL="postgresql://username:password@host:port/database"
POSTGRES_URL="postgresql://username:password@host:port/database"

# Authentication
REPLIT_AUTH_CLIENT_ID="your-replit-client-id"
REPLIT_AUTH_CLIENT_SECRET="your-replit-client-secret"
REPLIT_AUTH_CALLBACK_URL="http://localhost:5000/api/callback"
SESSION_SECRET="your-session-secret-key"

# AI Integration
GOOGLE_GEMINI_API_KEY="your-gemini-api-key"

# Social Media API
AYRSHARE_API_KEY="your-ayrshare-api-key"

# Stripe Payment Processing
STRIPE_PUBLISHABLE_KEY="pk_test_your-stripe-publishable-key"
STRIPE_SECRET_KEY="sk_test_your-stripe-secret-key"

# Application Configuration
NODE_ENV="development"
PORT="5000"
```

## 🚀 Installation Guide

### Quick Start (Replit)
1. Fork or clone the repository in Replit
2. Replit will automatically install dependencies
3. Configure environment variables in Secrets
4. Click the "Run" button to start the application

### Local Development
```bash
# Clone the repository
git clone https://github.com/your-username/1flow-csm.git
cd 1flow-csm

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration

# Push database schema
npm run db:push

# Start development server
npm run dev
```

### Production Build
```bash
# Build for production
npm run build

# Start production server
npm run start
```

## 🧪 Available Scripts

| Script | Description | Usage |
|--------|-------------|-------|
| `dev` | Start development server with hot reload | `npm run dev` |
| `build` | Build application for production | `npm run build` |
| `start` | Start production server | `npm run start` |
| `check` | Run TypeScript type checking | `npm run check` |
| `db:push` | Push database schema changes | `npm run db:push` |

## 🌐 API Routes

### Authentication
- `GET /api/auth/user` - Get current user information
- `GET /api/login` - Initiate OAuth login
- `GET /api/callback` - OAuth callback handler
- `POST /api/logout` - Logout user

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics

### Posts Management
- `GET /api/posts` - Get user posts with pagination
- `GET /api/posts/scheduled` - Get scheduled posts
- `POST /api/posts` - Create new post
- `PUT /api/posts/:id` - Update existing post
- `DELETE /api/posts/:id` - Delete post

### Social Media Accounts
- `GET /api/social-accounts` - Get connected social accounts
- `POST /api/social-accounts` - Connect new social account

### AI Content Generation
- `POST /api/ai/generate-content` - Generate AI content
- `GET /api/content-suggestions` - Get content suggestions

### Analytics
- `GET /api/analytics` - Get analytics data with date range

## 🎨 Development Guidelines

### Code Style
- Use TypeScript for all new code
- Follow ESLint and Prettier configurations
- Use functional components with hooks
- Implement proper error handling
- Add loading states for async operations

### Git Workflow
- Branch naming: `[type]/[ticket-number]-[description]`
- Types: `feature`, `bugfix`, `hotfix`, `refactor`, `docs`
- Example: `feature/123-ai-content-generator`

### Pull Request Template
```markdown
## Changes Made
- [ ] Feature implementation
- [ ] Bug fixes
- [ ] Refactoring
- [ ] Documentation updates

## Testing Steps
1. Step-by-step testing instructions
2. Expected outcomes
3. Edge cases covered

## Screenshots
[Add screenshots for UI changes]

## Review Checklist
- [ ] Code follows style guidelines
- [ ] Tests pass
- [ ] Documentation updated
- [ ] No console errors
- [ ] Responsive design verified
```

### Code Review Criteria
- **Functionality**: Features work as intended
- **Performance**: No unnecessary re-renders or API calls
- **Security**: Proper input validation and sanitization
- **Accessibility**: ARIA labels and keyboard navigation
- **Type Safety**: Proper TypeScript usage
- **Testing**: Unit tests for complex logic

## 🚀 Deployment Process

### Replit Deployment
1. Configure environment variables in Replit Secrets
2. Ensure database is properly configured
3. Deploy using Replit's deployment feature
4. Monitor logs for any issues

### Environment Configuration
- **Development**: Local development with hot reload
- **Staging**: Pre-production testing environment
- **Production**: Live application with optimized builds

### Rollback Procedures
1. Identify deployment issue
2. Revert to previous stable version
3. Monitor application health
4. Investigate and fix underlying issue

## 🔐 Security Considerations

- Environment variables stored securely
- API keys encrypted in transit and at rest
- User authentication via OAuth 2.0
- Input validation on all endpoints
- CSRF protection enabled
- HTTPS enforced in production

## 📊 Monitoring and Analytics

- Application performance monitoring
- Error tracking and logging
- User engagement analytics
- API usage statistics
- Database performance metrics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

- Documentation: `/docs`
- Issues: GitHub Issues
- Community: Discord/Slack channel
- Email: support@1flow-csm.com

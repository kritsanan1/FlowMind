
# 1FLOW.CSM Setup Guide

## Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

## Quick Start (Replit)
1. Fork this repository in Replit
2. Replit will automatically install dependencies
3. Configure environment variables in Replit Secrets (see below)
4. Click "Run" to start the development server

## Local Development Setup

### 1. Clone and Install
```bash
git clone <repository-url>
cd 1flow-csm
npm install
```

### 2. Environment Variables
Create a `.env` file in the root directory with these variables:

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

# Stripe Payment Processing (Optional)
STRIPE_PUBLISHABLE_KEY="pk_test_your-stripe-publishable-key"
STRIPE_SECRET_KEY="sk_test_your-stripe-secret-key"

# Application Configuration
NODE_ENV="development"
PORT="5000"
```

### 3. Database Setup
```bash
npm run db:push
```

### 4. Start Development Server
```bash
npm run dev
```

The application will be available at http://localhost:5000

## API Keys Setup

### Google Gemini AI
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Add it to your `.env` file as `GOOGLE_GEMINI_API_KEY`

### Ayrshare API
1. Sign up at [Ayrshare](https://www.ayrshare.com/)
2. Get your API key from the dashboard
3. Add it to your `.env` file as `AYRSHARE_API_KEY`

### Replit Authentication
1. Go to Replit Auth settings
2. Create OAuth application
3. Add client ID and secret to your `.env` file

## Development Workflow

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run check` - TypeScript type checking
- `npm run db:push` - Update database schema

### Code Standards
- TypeScript strict mode enabled
- ESLint configured for React and TypeScript
- Prettier for code formatting
- Pre-commit hooks for quality assurance

### Project Structure
```
1flow-csm/
├── client/          # React frontend
├── server/          # Express.js backend  
├── shared/          # Shared types and utilities
├── attached_assets/ # Documentation
└── README.md
```

## Troubleshooting

### Port Issues
- Default port is 5000
- If port is in use, check for running processes: `lsof -i :5000`

### Database Connection
- Verify DATABASE_URL format
- Ensure PostgreSQL service is running
- Check network connectivity

### Build Errors
- Run `npm run check` for TypeScript errors
- Clear node_modules and reinstall if needed
- Ensure all environment variables are set

## Team Collaboration

### Git Workflow
1. Create feature branch: `git checkout -b feature/your-feature`
2. Make changes and commit with descriptive messages
3. Push branch and create pull request
4. Code review required before merging

### Branch Naming Convention
- `feature/` - New features
- `bugfix/` - Bug fixes
- `hotfix/` - Critical fixes
- `refactor/` - Code refactoring

## Production Deployment

### Replit Deployment
1. Configure environment variables in Replit Secrets
2. Use Replit's built-in deployment feature
3. Monitor application health through Replit dashboard

### Environment Configuration
- Development: Local with hot reload
- Production: Optimized builds with error tracking

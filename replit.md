# replit.md

## Overview

1FLOW.CSM is a comprehensive cross-platform social media management application that combines AI-powered content generation with automated publishing capabilities. The application integrates Google Gemini AI for intelligent content creation and Ayrshare APIs for multi-platform social media distribution. Built as a full-stack TypeScript application, it features a React frontend with shadcn/ui components and an Express.js backend with PostgreSQL database integration.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and building
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and dark mode support
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation for type-safe form handling

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Authentication**: Replit Auth with OpenID Connect and session management
- **API Design**: RESTful API endpoints with comprehensive error handling

### Database Design
- **Database**: PostgreSQL with Neon serverless hosting
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Tables**: 
  - Users with subscription tiers and usage tracking
  - Social accounts for platform connections
  - Posts with scheduling and status tracking
  - Content suggestions from AI
  - Analytics for performance metrics
  - Sessions for authentication state

### Authentication & Authorization
- **Provider**: Replit Auth integration with OpenID Connect
- **Session Storage**: PostgreSQL-backed sessions with connect-pg-simple
- **Security**: HTTP-only cookies with secure flags and CSRF protection
- **User Management**: Automatic user creation and profile management

### AI Integration Architecture
- **Primary AI**: Google Gemini AI for content generation and analysis
- **Content Generation**: Multi-platform optimized content creation
- **Sentiment Analysis**: AI-powered content sentiment evaluation
- **Usage Tracking**: AI credits system with subscription-based limits

### Social Media Integration
- **API Service**: Ayrshare for multi-platform publishing
- **Supported Platforms**: Facebook, Instagram, LinkedIn, Twitter/X, TikTok, YouTube, Pinterest, Reddit, and more
- **Scheduling**: Time-based content scheduling with queue management
- **Analytics**: Cross-platform engagement tracking and reporting

### Subscription & Monetization
- **Tiers**: Starter, Professional, Enterprise, and Agency plans
- **Usage Limits**: Monthly post limits, AI credits, and account connections
- **Payment Processing**: Stripe integration for subscription management
- **Feature Gates**: Tier-based feature access control

## External Dependencies

### Core Services
- **Neon Database**: Serverless PostgreSQL hosting for production data storage
- **Google Gemini AI**: Advanced AI model for content generation and analysis
- **Ayrshare API**: Multi-platform social media publishing service
- **Replit Auth**: Authentication and user management service

### Development & Build Tools
- **Vite**: Frontend build tool and development server
- **Drizzle Kit**: Database schema management and migrations
- **TypeScript**: Type safety across the entire application stack
- **ESBuild**: Server-side bundling for production deployment

### UI & Styling Libraries
- **Radix UI**: Headless component primitives for accessible UI components
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Lucide React**: Icon library for consistent iconography
- **React Icons**: Additional icon sets for platform-specific branding

### Data & State Management
- **TanStack Query**: Server state management with caching and synchronization
- **React Hook Form**: Form state management with validation
- **Zod**: Runtime type validation for API requests and responses

### Payment & Analytics
- **Stripe**: Payment processing and subscription management
- **Chart.js**: Data visualization for analytics dashboards
- **Date-fns**: Date manipulation and formatting utilities

### Deployment & Infrastructure
- **Replit**: Development environment and hosting platform
- **Production Status**: Ready for deployment with documented build process
- **CI/CD**: Build scripts and deployment guides prepared
- **Monitoring**: Error handling and logging framework implemented
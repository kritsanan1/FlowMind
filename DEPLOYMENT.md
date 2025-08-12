# 1FLOW.CSM - Deployment Guide

## Current Status
✅ **Application Architecture Complete**
- React frontend with TypeScript and Vite
- Express.js backend with PostgreSQL
- Authentication via Replit Auth
- AI integration with Google Gemini
- Social media management via Ayrshare
- Subscription management with Stripe

⚠️ **Critical Issues to Resolve Before Deployment**

### 1. Dependency Conflicts
**Issue**: Vite version mismatch causing npm install failures
- `@tailwindcss/vite@4.1.3` requires Vite ^5.2.0 || ^6
- Current project has Vite ^7.1.2

**Solution**: Update Tailwind Vite plugin or downgrade Vite
```bash
npm install @tailwindcss/vite@latest --save-dev
# OR
npm install vite@^6.0.0 --save-dev
```

### 2. Missing Development Dependencies
**Required packages not installed**:
- `tsx` - TypeScript execution
- `vite` - Build tool
- `esbuild` - Server bundling

**Solution**: Install with legacy peer deps flag
```bash
npm install --legacy-peer-deps
```

## Environment Variables Required

### Production Environment
```env
# Database
DATABASE_URL=postgresql://...
PGHOST=...
PGPORT=5432
PGUSER=...
PGPASSWORD=...
PGDATABASE=...

# Authentication
SESSION_SECRET=your-session-secret
REPL_ID=your-repl-id
ISSUER_URL=https://replit.com/oidc
REPLIT_DOMAINS=your-production-domain.com

# API Services
GEMINI_API_KEY=your-gemini-api-key
AYRSHARE_API_KEY=your-ayrshare-api-key

# Payment Processing
STRIPE_SECRET_KEY=sk_...
VITE_STRIPE_PUBLIC_KEY=pk_...
```

## Deployment Steps

### Step 1: Fix Dependencies
```bash
# Clear node_modules and package-lock
rm -rf node_modules package-lock.json

# Install with legacy peer deps
npm install --legacy-peer-deps

# Verify build works
npm run build
```

### Step 2: Database Migration
```bash
# Push schema to production database
npm run db:push
```

### Step 3: Build Production Assets
```bash
# Build frontend and backend
npm run build

# Test production build locally
npm start
```

### Step 4: Deploy to Replit
1. Click "Deploy" button in Replit
2. Configure environment variables
3. Select appropriate machine type
4. Enable autoscaling if needed

## Monitoring & Maintenance

### Health Checks
- Monitor `/api/health` endpoint
- Check database connectivity
- Verify external API responses

### Performance Metrics
- Response times for API endpoints
- Database query performance
- Frontend load times
- Error rates

### Log Monitoring
- Server error logs
- Failed API requests
- Authentication failures
- Payment processing errors

## CI/CD Pipeline (Optional)

### GitHub Actions Workflow
```yaml
name: Deploy 1FLOW.CSM
on:
  push:
    branches: [main]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci --legacy-peer-deps
      - run: npm test
  
  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: npm run build
      - name: Deploy to Replit
        run: # Add Replit deployment script
```

## Troubleshooting

### Common Issues

1. **Build Failures**
   - Check TypeScript errors: `npm run check`
   - Verify all imports are correct
   - Ensure environment variables are set

2. **Authentication Issues**
   - Verify REPLIT_DOMAINS includes production domain
   - Check SESSION_SECRET is set and secure
   - Ensure HTTPS is enabled

3. **API Failures**
   - Verify API keys are valid and have proper permissions
   - Check rate limits and usage quotas
   - Monitor external service status

4. **Database Connection**
   - Verify DATABASE_URL format
   - Check network connectivity
   - Ensure SSL is properly configured

## Security Considerations

### Production Checklist
- [ ] All API keys stored as secrets
- [ ] HTTPS enabled and enforced
- [ ] CORS properly configured
- [ ] Rate limiting implemented
- [ ] Input validation on all endpoints
- [ ] SQL injection protection via Drizzle ORM
- [ ] Session security with secure cookies
- [ ] Regular dependency updates

## Scaling Considerations

### Performance Optimization
- Enable database connection pooling
- Implement Redis caching for session storage
- Add CDN for static assets
- Enable gzip compression
- Optimize database queries with indexes

### Horizontal Scaling
- Stateless server architecture
- Load balancer configuration
- Database read replicas
- Microservices architecture for high load
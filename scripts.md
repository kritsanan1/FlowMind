
# Scripts Documentation

## NPM Scripts Reference

| Script | Description | Parameters | Example | Troubleshooting |
|--------|-------------|------------|---------|-----------------|
| `dev` | Starts development server with hot reload and TypeScript compilation | None | `npm run dev` | If port 5000 is in use, check for other running processes. Ensure PostgreSQL is running and accessible. |
| `build` | Builds application for production, compiles TypeScript and bundles assets | None | `npm run build` | Clear `dist/` folder if build fails. Check for TypeScript errors with `npm run check`. Ensure all dependencies are installed. |
| `start` | Starts production server from built assets | None | `npm run start` | Ensure `npm run build` was run first. Check that `dist/index.js` exists. Verify environment variables are set correctly. |
| `check` | Runs TypeScript type checking without compilation | None | `npm run check` | Fix TypeScript errors shown in output. Check `tsconfig.json` configuration. Ensure all type definitions are installed. |
| `db:push` | Pushes database schema changes to PostgreSQL using Drizzle Kit | None | `npm run db:push` | Verify `DATABASE_URL` is correct. Ensure PostgreSQL server is running. Check network connectivity to database. |

## Script Details

### Development Script (`npm run dev`)
```bash
NODE_ENV=development tsx server/index.ts
```

**Purpose**: 
- Starts Express.js server with TypeScript compilation via TSX
- Enables hot module replacement for rapid development
- Serves both API endpoints and frontend assets
- Provides detailed logging for debugging

**Expected Output**:
```
[express] serving on port 5000
[vite] connected.
```

**Common Issues**:
- **Port already in use**: Kill existing processes on port 5000
- **Database connection failed**: Check PostgreSQL service and connection string
- **TypeScript errors**: Run `npm run check` to identify type issues
- **Module not found**: Run `npm install` to ensure dependencies are installed

### Build Script (`npm run build`)
```bash
vite build && esbuild server/index.ts --platform=node --packages=external --bundle --format=esm --outdir=dist
```

**Purpose**:
- Compiles React frontend using Vite for optimal production bundle
- Bundles Express.js server code using esbuild
- Optimizes assets and generates source maps
- Prepares application for production deployment

**Expected Output**:
```
✓ built in 2.34s
dist/
├── assets/
│   ├── index-[hash].js
│   └── index-[hash].css
└── index.js
```

**Common Issues**:
- **Build fails**: Check for TypeScript errors and dependency issues
- **Asset optimization errors**: Verify all imports are correct
- **Memory issues**: Increase Node.js heap size if needed

### Production Script (`npm run start`)
```bash
NODE_ENV=production node dist/index.js
```

**Purpose**:
- Runs the production build of the application
- Serves optimized static assets
- Enables production-level logging and error handling
- Uses compiled JavaScript for better performance

**Expected Output**:
```
[express] serving on port 5000
```

**Common Issues**:
- **File not found**: Ensure `npm run build` completed successfully
- **Environment variables missing**: Verify all production env vars are set
- **Database connection**: Confirm production database is accessible

### Type Checking (`npm run check`)
```bash
tsc
```

**Purpose**:
- Validates TypeScript types across the entire codebase
- Identifies type errors without compilation
- Ensures type safety before building or deploying
- Provides detailed error reporting

**Expected Output** (success):
```
No TypeScript errors found
```

**Common Issues**:
- **Type errors**: Fix reported type mismatches
- **Missing declarations**: Install missing `@types/*` packages
- **Configuration issues**: Check `tsconfig.json` settings

### Database Schema Push (`npm run db:push`)
```bash
drizzle-kit push
```

**Purpose**:
- Synchronizes Drizzle ORM schema with PostgreSQL database
- Creates or alters tables based on schema definitions
- Applies migrations for schema changes
- Validates database structure

**Expected Output**:
```
✓ Schema pushed successfully
Tables: users, posts, social_accounts, analytics, sessions
```

**Common Issues**:
- **Connection refused**: Verify database URL and network access
- **Permission denied**: Ensure database user has appropriate privileges
- **Schema conflicts**: Resolve conflicting table definitions
- **Migration errors**: Check for breaking schema changes

## Environment-Specific Usage

### Development Environment
```bash
# Full development cycle
npm install          # Install dependencies
npm run db:push     # Set up database
npm run dev         # Start development server
```

### Production Deployment
```bash
# Production build and deployment
npm ci              # Clean install for production
npm run check       # Validate TypeScript
npm run build       # Build for production
npm run start       # Start production server
```

### Continuous Integration
```bash
# CI/CD pipeline steps
npm ci
npm run check
npm run build
npm test           # If tests are implemented
```

## Performance Tips

- **Development**: Use `npm run dev` for fast hot reload during development
- **Production**: Always run `npm run build` before deployment
- **Type Safety**: Run `npm run check` regularly during development
- **Database**: Use `npm run db:push` after schema changes

## Troubleshooting Guide

### Server Won't Start
1. Check if port 5000 is available: `lsof -i :5000`
2. Verify environment variables are set correctly
3. Ensure database connection is working
4. Check Node.js version compatibility

### Build Failures
1. Clear node_modules and package-lock.json, then reinstall
2. Check for TypeScript errors with `npm run check`
3. Verify all imports are correct and files exist
4. Ensure adequate disk space and memory

### Database Issues
1. Verify `DATABASE_URL` format and credentials
2. Test database connection independently
3. Check PostgreSQL service status
4. Review firewall and network settings

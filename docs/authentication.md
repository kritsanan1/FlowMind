
# Authentication & Security Documentation

## Overview
1FLOW.CSM uses Replit Auth with OpenID Connect for secure user authentication and session management. This document outlines the authentication flows, security measures, and error handling procedures.

## Authentication Methods

### 1. Replit OAuth (Primary)
- **Provider**: Replit Auth with OpenID Connect
- **Scopes**: `openid email profile offline_access`
- **Token Type**: JWT with refresh tokens
- **Session Storage**: PostgreSQL with HTTP-only cookies

### 2. Session Management
- **Storage**: PostgreSQL `sessions` table with connect-pg-simple
- **Security**: HTTP-only cookies with secure flags
- **Expiration**: 7 days with automatic refresh
- **CSRF Protection**: Built-in with session middleware

## Authentication Flow

### Login Process
1. User clicks "Login" button
2. Redirect to `/api/login` endpoint
3. Server redirects to Replit OAuth service
4. User authenticates with Replit
5. OAuth service redirects to `/api/callback`
6. Server exchanges authorization code for tokens
7. User profile is created/updated in database
8. Session is established with HTTP-only cookie
9. User redirected to dashboard

### Token Refresh
- Automatic refresh using refresh tokens
- Background renewal before expiration
- Graceful fallback to re-authentication if refresh fails

### Logout Process
1. User clicks logout or session expires
2. Server clears session from database
3. HTTP-only cookie is cleared
4. User redirected to landing page

## Security Measures

### Row Level Security (RLS)
```sql
-- Users can only access their own data
CREATE POLICY "Users can view own profile" ON users 
FOR SELECT USING (id = auth.uid()::text);

-- Similar policies for all user-related tables
```

### Data Access Controls
- **User Isolation**: RLS ensures users can only access their own data
- **API Authentication**: All API endpoints require valid session
- **Resource Authorization**: Users can only modify their own resources
- **Rate Limiting**: Built-in protection against abuse

### Session Security
- **HTTP-Only Cookies**: Prevents XSS attacks
- **Secure Flag**: HTTPS-only in production
- **SameSite**: CSRF protection
- **Automatic Expiration**: 7-day maximum session length

## Error Handling

### Authentication Errors
```javascript
// Unauthorized access
{
  status: 401,
  message: "Authentication required",
  redirectTo: "/login"
}

// Session expired
{
  status: 401,
  message: "Session expired",
  redirectTo: "/login"
}

// Invalid token
{
  status: 401,
  message: "Invalid authentication token",
  redirectTo: "/login"
}
```

### Authorization Errors
```javascript
// Insufficient permissions
{
  status: 403,
  message: "Access denied",
  requiredPermission: "premium_feature"
}

// Resource not found or no access
{
  status: 404,
  message: "Resource not found"
}
```

## Implementation Examples

### Protected Route Middleware
```typescript
export function isAuthenticated(req: any, res: any, next: any) {
  if (!req.user || !req.user.claims) {
    return res.status(401).json({ 
      message: "Authentication required",
      redirectTo: "/login"
    });
  }
  next();
}
```

### Client-Side Auth Hook
```typescript
const { user, isLoading, error } = useAuth();

if (isLoading) return <LoadingSpinner />;
if (error) return <ErrorMessage />;
if (!user) return <LoginPrompt />;

return <AuthenticatedApp />;
```

### Audit Logging
All authentication events are logged for security monitoring:
- Login attempts (success/failure)
- Session creation/destruction
- Token refresh events
- Permission violations

## Testing Authentication

### Development Testing
1. Ensure environment variables are set correctly
2. Test login/logout flow in development
3. Verify session persistence across page reloads
4. Test token refresh mechanism

### Security Testing
1. Verify RLS policies prevent data leakage
2. Test session expiration handling
3. Validate CSRF protection
4. Check for XSS vulnerabilities

## Troubleshooting

### Common Issues
1. **"Authentication required" errors**: Check session validity and cookie settings
2. **Redirect loops**: Verify callback URL configuration
3. **CORS errors**: Ensure proper domain configuration in Replit Auth
4. **Session not persisting**: Check PostgreSQL connection and session store

### Debug Mode
Enable authentication debugging by setting:
```bash
DEBUG_AUTH=true
```

This will log detailed authentication flow information for troubleshooting.

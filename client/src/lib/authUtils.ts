export function isUnauthorizedError(error: any): boolean {
  return error?.response?.status === 401 || 
         error?.status === 401 ||
         /^401: .*Unauthorized/.test(error?.message || '');
}

export function isForbiddenError(error: any): boolean {
  return error?.response?.status === 403 || error?.status === 403;
}

export function isAuthError(error: any): boolean {
  return isUnauthorizedError(error) || isForbiddenError(error);
}

export function getAuthRedirectUrl(): string {
  return "/api/login";
}

export function getLogoutUrl(): string {
  return "/api/logout";
}

export function shouldRedirectToOnboarding(user: any): boolean {
  return user && !user.onboardingCompleted;
}

export function hasRequiredPermissions(user: any, requiredTier: string): boolean {
  const tierHierarchy = ['starter', 'professional', 'enterprise', 'agency'];
  const userTierIndex = tierHierarchy.indexOf(user?.subscriptionTier || 'starter');
  const requiredTierIndex = tierHierarchy.indexOf(requiredTier);
  
  return userTierIndex >= requiredTierIndex;
}

export function canAccessFeature(user: any, feature: string): boolean {
  if (!user) return false;
  
  const featurePermissions = {
    'ai_generation': ['starter', 'professional', 'enterprise', 'agency'],
    'bulk_upload': ['professional', 'enterprise', 'agency'],
    'white_label': ['enterprise', 'agency'],
    'multi_client': ['agency'],
    'custom_integrations': ['enterprise', 'agency'],
    'advanced_analytics': ['professional', 'enterprise', 'agency'],
  };
  
  const allowedTiers = featurePermissions[feature as keyof typeof featurePermissions] || [];
  return allowedTiers.includes(user.subscriptionTier || 'starter');
}

export function getDisplayName(user: any): string {
  if (!user) return 'User';
  return user.displayName || 
         `${user.firstName || ''} ${user.lastName || ''}`.trim() || 
         user.email?.split('@')[0] || 
         'User';
}

export function getUserInitials(user: any): string {
  if (!user) return 'U';
  
  if (user.firstName && user.lastName) {
    return `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
  }
  
  if (user.displayName) {
    const names = user.displayName.split(' ');
    if (names.length >= 2) {
      return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return names[0][0].toUpperCase();
  }
  
  if (user.email) {
    return user.email[0].toUpperCase();
  }
  
  return 'U';
}

export function isUserSubscribed(user: any): boolean {
  return user && user.subscriptionStatus === 'active';
}

export function canCreateMorePosts(user: any, currentUsage: number): boolean {
  if (!user) return false;
  
  const limits = {
    starter: 50,
    professional: 500,
    enterprise: 2000,
    agency: -1 // unlimited
  };
  
  const limit = limits[user.subscriptionTier as keyof typeof limits] || 50;
  return limit === -1 || currentUsage < limit;
}

export function canUseMoreAICredits(user: any, currentUsage: number): boolean {
  if (!user) return false;
  
  const limits = {
    starter: 100,
    professional: 1000,
    enterprise: 5000,
    agency: -1 // unlimited
  };
  
  const limit = limits[user.subscriptionTier as keyof typeof limits] || 100;
  return limit === -1 || currentUsage < limit;
}

export function getSubscriptionLimits(tier: string) {
  const limits = {
    starter: { monthlyPosts: 50, aiCredits: 100, accounts: 3 },
    professional: { monthlyPosts: 500, aiCredits: 1000, accounts: 10 },
    enterprise: { monthlyPosts: 2000, aiCredits: 5000, accounts: -1 },
    agency: { monthlyPosts: -1, aiCredits: -1, accounts: -1 }
  };
  
  return limits[tier as keyof typeof limits] || limits.starter;
}

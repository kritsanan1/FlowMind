import { ReactNode } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useLocation } from "wouter";
import { useEffect } from "react";

interface ProtectedRouteProps {
  children: ReactNode;
  requireOnboarding?: boolean;
  fallbackPath?: string;
}

export function ProtectedRoute({ 
  children, 
  requireOnboarding = false, 
  fallbackPath = "/" 
}: ProtectedRouteProps) {
  const { user, isLoading, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated) {
        // Redirect to landing page for unauthenticated users
        setLocation("/");
        return;
      }

      if (requireOnboarding && user && !user.onboardingCompleted) {
        // Redirect to onboarding if required but not completed
        setLocation("/onboarding");
        return;
      }

      if (!requireOnboarding && user && !user.onboardingCompleted) {
        // Redirect to onboarding if user hasn't completed it
        setLocation("/onboarding");
        return;
      }
    }
  }, [isLoading, isAuthenticated, user, setLocation, requireOnboarding]);

  // Show loading state while checking auth
  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Don't render children if auth checks fail
  if (!isAuthenticated) {
    return null;
  }

  if (user && !user.onboardingCompleted && !requireOnboarding) {
    return null;
  }

  if (requireOnboarding && user && user.onboardingCompleted) {
    return null;
  }

  return <>{children}</>;
}

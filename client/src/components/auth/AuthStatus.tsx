import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, CheckCircle, Loader2, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

interface AuthStatusProps {
  showLogout?: boolean;
  variant?: "minimal" | "detailed";
  className?: string;
}

export function AuthStatus({
  showLogout = true,
  variant = "detailed",
  className,
}: AuthStatusProps) {
  const { user, isLoading, isAuthenticated, logout, error } = useAuth();

  if (isLoading) {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        <Loader2 className="h-4 w-4 animate-spin" />
        {variant === "detailed" && (
          <span className="text-sm">Checking authentication...</span>
        )}
      </div>
    );
  }

  if (error || !isAuthenticated) {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        <Badge variant="destructive" className="flex items-center gap-1">
          <AlertCircle className="h-3 w-3" />
          {variant === "detailed" ? "Not authenticated" : "Auth Error"}
        </Badge>
        {variant === "detailed" && (
          <Button
            size="sm"
            variant="outline"
            onClick={() => (window.location.href = "/api/login")}
          >
            Sign In
          </Button>
        )}
      </div>
    );
  }

  if (isAuthenticated && user) {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        <Badge variant="success" className="flex items-center gap-1">
          <CheckCircle className="h-3 w-3" />
          {variant === "detailed" ? "Authenticated" : "✓"}
        </Badge>

        {variant === "detailed" && (
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              {user.displayName ||
                user.firstName ||
                user.email?.split("@")[0] ||
                "User"}
            </span>
            {showLogout && (
              <Button
                size="sm"
                variant="ghost"
                onClick={logout}
                className="text-muted-foreground hover:text-foreground"
              >
                <LogOut className="h-3 w-3" />
              </Button>
            )}
          </div>
        )}
      </div>
    );
  }

  return null;
}

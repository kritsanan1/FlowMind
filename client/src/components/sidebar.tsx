import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/hooks/useAuth";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import {
  Share2,
  Home,
  Edit3,
  Calendar,
  BarChart3,
  Link,
  Bot,
  Users,
  Settings,
  Crown,
  LogOut,
  Menu,
  X
} from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { useState, useEffect } from "react";

const navigation = [
  { name: "Dashboard", href: "/", icon: Home },
  { name: "Compose", href: "/compose", icon: Edit3 },
  { name: "Schedule", href: "/schedule", icon: Calendar },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Social Accounts", href: "/accounts", icon: Link },
  { name: "AI Assistant", href: "/ai-assistant", icon: Bot },
  { name: "Team", href: "/team", icon: Users },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const { user, logout } = useAuth();
  const [location, setLocation] = useLocation();
  const isMobile = useIsMobile();
  const [isOpen, setIsOpen] = useState(false);

  const { data: stats } = useQuery({
    queryKey: ["/api/dashboard/stats"],
  });

  const getInitials = (firstName?: string, lastName?: string) => {
    return `${firstName?.[0] || ''}${lastName?.[0] || ''}`.toUpperCase() || 'U';
  };

  const getSubscriptionColor = (tier: string) => {
    switch (tier) {
      case 'professional':
        return 'from-primary to-secondary';
      case 'enterprise':
        return 'from-purple-600 to-blue-600';
      case 'agency':
        return 'from-orange-500 to-red-500';
      default:
        return 'from-gray-400 to-gray-600';
    }
  };

  const postsUsed = (stats as any)?.monthlyPostsUsed || 0;
  const postsLimit = (stats as any)?.monthlyPostsLimit || 50;
  const usagePercentage = Math.min((postsUsed / postsLimit) * 100, 100);

  // Close mobile menu on route change
  useEffect(() => {
    if (isMobile) {
      setIsOpen(false);
    }
  }, [location, isMobile]);

  // Mobile hamburger button
  const MobileMenuButton = () => (
    <Button
      variant="ghost"
      size="sm"
      className={cn(
        "fixed top-4 left-4 z-50 touch-target mobile-tap",
        "md:hidden",
        isOpen && "text-white"
      )}
      onClick={() => setIsOpen(!isOpen)}
      aria-label={isOpen ? "Close menu" : "Open menu"}
    >
      {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
    </Button>
  );

  if (isMobile) {
    return (
      <>
        <MobileMenuButton />

        {/* Mobile overlay */}
        {isOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setIsOpen(false)}
          />
        )}

        {/* Mobile sidebar */}
        <div className={cn(
          "sidebar-mobile bg-card border-r border-border safe-area-inset",
          isOpen && "open"
        )}>
          <div className="flex flex-col h-full">
            <div className="p-6 pt-16">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Share2 className="w-5 h-5 text-white" />
                </div>
                <span className="font-display font-bold text-lg">1FLOW.CSM</span>
              </div>

              <nav className="space-y-2">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  const isActive = location === item.href;
                  return (
                    <Button
                      key={item.name}
                      variant={isActive ? "secondary" : "ghost"}
                      className={cn(
                        "w-full justify-start gap-3 h-11",
                        isActive
                          ? "bg-sidebar-accent text-sidebar-accent-foreground"
                          : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                      )}
                      onClick={() => {
                        setLocation(item.href);
                        setIsOpen(false);
                      }}
                    >
                      <Icon className="w-5 h-5" />
                      {item.name}
                    </Button>
                  );
                })}
              </nav>
            </div>

            <div className="mt-auto p-6">
              <Button 
                variant="ghost" 
                onClick={() => window.location.href = '/api/logout'}
                className="w-full justify-start gap-3 h-12 touch-target mobile-tap text-fluid-base"
              >
                <LogOut className="w-5 h-5" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </>
    );
  }

  // Desktop sidebar
  return (
    <div className="flex h-screen w-64 flex-col bg-sidebar border-r border-sidebar-border">
      {/* Logo */}
      <div className="flex items-center gap-2 p-6 border-b border-sidebar-border">
        <div className="w-8 h-8 bg-sidebar-primary rounded-lg flex items-center justify-center">
          <Share2 className="w-5 h-5 text-sidebar-primary-foreground" />
        </div>
        <span className="text-xl font-display font-bold text-sidebar-foreground">
          1FLOW.CSM
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.href;

          return (
            <Button
              key={item.name}
              variant={isActive ? "secondary" : "ghost"}
              className={cn(
                "w-full justify-start gap-3 h-11",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
              onClick={() => setLocation(item.href)}
            >
              <Icon className="w-5 h-5" />
              {item.name}
            </Button>
          );
        })}
      </nav>

      {/* Subscription Status */}
      <div className="p-4 border-t border-sidebar-border">
        <div className={cn(
          "bg-gradient-to-r rounded-lg p-4 text-white",
          getSubscriptionColor((user as any)?.subscriptionTier || 'starter')
        )}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium capitalize">
              {(user as any)?.subscriptionTier || 'Starter'} Plan
            </span>
            <Crown className="w-4 h-4 text-accent" />
          </div>

          <div className="text-xs opacity-90 mb-2">
            {postsUsed} / {postsLimit} posts this month
          </div>

          <Progress 
            value={usagePercentage} 
            className="h-2 bg-white/20"
          />

          <Button
            variant="link"
            size="sm"
            className="text-white underline p-0 h-auto mt-2 text-xs hover:text-accent"
          >
            Upgrade Plan
          </Button>
        </div>
      </div>

      {/* User Profile */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-sidebar-accent transition-colors cursor-pointer">
          {(user as any)?.profileImageUrl ? (
            <img 
              src={(user as any).profileImageUrl} 
              alt="Profile" 
              className="w-10 h-10 rounded-full object-cover"
            />
          ) : (
            <div className="w-10 h-10 bg-gradient-to-br from-sidebar-primary to-secondary rounded-full flex items-center justify-center text-white font-semibold text-sm">
              {getInitials((user as any)?.firstName, (user as any)?.lastName)}
            </div>
          )}

          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-foreground truncate">
              {(user as any)?.firstName && (user as any)?.lastName 
                ? `${(user as any).firstName} ${(user as any).lastName}`
                : (user as any)?.email || 'User'
              }
            </p>
            <p className="text-xs text-sidebar-foreground/60 capitalize">
              {(user as any)?.subscriptionTier || 'Starter'} Plan
            </p>
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="p-1 h-auto text-sidebar-foreground/60 hover:text-sidebar-foreground"
            onClick={() => window.location.href = '/api/logout'}
          >
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
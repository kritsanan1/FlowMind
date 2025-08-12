
import { Sidebar } from "@/components/sidebar";
import { StatsCard } from "@/components/dashboard/stats-card";
import { PerformanceChart } from "@/components/dashboard/performance-chart";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { UpcomingPosts } from "@/components/dashboard/upcoming-posts";
import { ConnectedAccounts } from "@/components/dashboard/connected-accounts";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { useIsMobile } from "@/hooks/use-mobile";
import { 
  TrendingUp, 
  Users, 
  MessageSquare, 
  Calendar, 
  Zap,
  PlusCircle,
  BarChart3,
  Settings
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLocation } from "wouter";

export default function Dashboard() {
  const { user } = useAuth();
  const isMobile = useIsMobile();
  const [, setLocation] = useLocation();

  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/dashboard/stats"],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  const userName = user?.firstName || user?.email?.split('@')[0] || 'there';

  // Quick action buttons for mobile
  const quickActions = [
    {
      label: "Create Post",
      icon: PlusCircle,
      href: "/compose",
      variant: "default" as const,
    },
    {
      label: "Analytics",
      icon: BarChart3,
      href: "/analytics",
      variant: "outline" as const,
    },
    {
      label: "Schedule",
      icon: Calendar,
      href: "/schedule",
      variant: "outline" as const,
    },
    {
      label: "Settings",
      icon: Settings,
      href: "/settings",
      variant: "ghost" as const,
    },
  ];

  if (isLoading) {
    return (
      <div className="flex h-screen bg-background">
        {!isMobile && <Sidebar />}
        <main className="flex-1 p-6">
          <div className="flex items-center justify-center h-full">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background">
      {!isMobile && <Sidebar />}
      
      <main className={`flex-1 overflow-auto ${isMobile ? 'pb-safe-area' : ''}`}>
        <div className={`p-4 space-y-6 ${isMobile ? 'pt-16' : 'p-6'}`}>
          {/* Welcome Header */}
          <div className="space-y-2">
            <h1 className={`font-display font-bold text-foreground ${isMobile ? 'text-xl' : 'text-3xl'}`}>
              {getGreeting()}, {userName}! 👋
            </h1>
            <p className={`text-muted-foreground ${isMobile ? 'text-sm' : 'text-lg'}`}>
              Here's what's happening with your social media presence today.
            </p>
          </div>

          {/* Quick Actions - Mobile Only */}
          {isMobile && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  {quickActions.map((action) => (
                    <Button
                      key={action.label}
                      variant={action.variant}
                      size="sm"
                      className="h-12 flex flex-col gap-1 touch-target"
                      onClick={() => setLocation(action.href)}
                    >
                      <action.icon className="h-4 w-4" />
                      <span className="text-xs">{action.label}</span>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Stats Overview */}
          <div className={`grid gap-4 ${isMobile ? 'grid-cols-2' : 'grid-cols-2 md:grid-cols-4'}`}>
            <StatsCard
              title="Total Posts"
              value={stats?.totalPosts || 0}
              change={stats?.postsChange || 0}
              icon={TrendingUp}
              description="This month"
            />
            <StatsCard
              title="Followers"
              value={stats?.totalFollowers || 0}
              change={stats?.followersChange || 0}
              icon={Users}
              description="Across platforms"
            />
            <StatsCard
              title="Engagement"
              value={stats?.totalEngagement || 0}
              change={stats?.engagementChange || 0}
              icon={MessageSquare}
              description="This week"
            />
            <StatsCard
              title="Scheduled"
              value={stats?.scheduledPosts || 0}
              change={0}
              icon={Calendar}
              description="Upcoming posts"
            />
          </div>

          {/* AI Credits Status - Mobile Optimized */}
          {user?.subscriptionTier && (
            <Card className={`${stats?.aiCreditsUsed / stats?.aiCreditsLimit > 0.8 ? 'border-orange-200 bg-orange-50' : ''}`}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-yellow-500" />
                    <div>
                      <p className={`font-medium ${isMobile ? 'text-sm' : 'text-base'}`}>
                        AI Credits
                      </p>
                      <p className={`text-muted-foreground ${isMobile ? 'text-xs' : 'text-sm'}`}>
                        {stats?.aiCreditsUsed || 0} / {stats?.aiCreditsLimit || 100} used
                      </p>
                    </div>
                  </div>
                  <Badge variant={stats?.aiCreditsUsed / stats?.aiCreditsLimit > 0.8 ? "destructive" : "secondary"}>
                    {Math.round(((stats?.aiCreditsUsed || 0) / (stats?.aiCreditsLimit || 100)) * 100)}% used
                  </Badge>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Main Content Grid */}
          <div className={`grid gap-6 ${isMobile ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-3'}`}>
            {/* Performance Chart - Full width on mobile */}
            <div className={`${isMobile ? 'col-span-1' : 'col-span-2'}`}>
              <PerformanceChart />
            </div>

            {/* Side Panel */}
            <div className="space-y-6">
              <ConnectedAccounts />
              <UpcomingPosts />
            </div>
          </div>

          {/* Recent Activity - Full width */}
          <RecentActivity />

          {/* Mobile Bottom Spacing */}
          {isMobile && <div className="h-4" />}
        </div>
      </main>
    </div>
  );
}

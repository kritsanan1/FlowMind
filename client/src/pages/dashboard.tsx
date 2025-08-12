import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Sidebar } from "@/components/sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Plus, Bot, Calendar, BarChart3, TrendingUp, Users, Share2, Bell } from "lucide-react";
import { StatsCard } from "@/components/dashboard/stats-card";
import { PerformanceChart } from "@/components/dashboard/performance-chart";
import { ConnectedAccounts } from "@/components/dashboard/connected-accounts";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { UpcomingPosts } from "@/components/dashboard/upcoming-posts";
import { AIGeneratorModal } from "@/components/modals/ai-generator-modal";
import { useState } from "react";

export default function Dashboard() {
  const { user } = useAuth();
  const [showAIModal, setShowAIModal] = useState(false);

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["/api/dashboard/stats"],
  });

  const { data: recentPosts } = useQuery({
    queryKey: ["/api/posts"],
    select: (data) => (data as any)?.slice(0, 5) || [],
  });

  const { data: scheduledPosts } = useQuery({
    queryKey: ["/api/posts/scheduled"],
  });

  if (statsLoading) {
    return (
      <div className="flex h-screen">
        <Sidebar />
        <div className="flex-1 flex items-center justify-center">
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-card shadow-sm border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-display font-bold text-foreground">
                Dashboard
              </h1>
              <p className="text-muted-foreground text-sm">
                Welcome back! Here's what's happening with your social media.
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <Button 
                onClick={() => setShowAIModal(true)}
                className="gap-2"
              >
                <Bot className="w-4 h-4" />
                Generate Content
              </Button>
              
              <Button variant="outline" size="icon">
                <Bell className="w-4 h-4" />
              </Button>
              
              {(user as any)?.profileImageUrl ? (
                <img 
                  src={(user as any).profileImageUrl} 
                  alt="Profile" 
                  className="w-8 h-8 rounded-full object-cover"
                />
              ) : (
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-semibold text-sm">
                  {(user as any)?.firstName?.[0]}{(user as any)?.lastName?.[0]}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatsCard
              title="Total Posts"
              value={(stats as any)?.totalPosts || 0}
              change="+12%"
              icon={Share2}
              trend="up"
            />
            <StatsCard
              title="Total Engagement"
              value={`${((stats as any)?.totalEngagement || 0) >= 1000 ? `${Math.round(((stats as any)?.totalEngagement || 0) / 1000 * 10) / 10}K` : (stats as any)?.totalEngagement || 0}`}
              change="+8.5%"
              icon={TrendingUp}
              trend="up"
            />
            <StatsCard
              title="Followers"
              value={`${((stats as any)?.totalFollowers || 0) >= 1000 ? `${Math.round(((stats as any)?.totalFollowers || 0) / 1000 * 10) / 10}K` : (stats as any)?.totalFollowers || 0}`}
              change="+5.2%"
              icon={Users}
              trend="up"
            />
            <StatsCard
              title="AI Credits"
              value={(stats as any)?.aiCredits || 0}
              change="150 remaining"
              icon={Bot}
              trend="neutral"
            />
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Connected Accounts */}
            <div className="lg:col-span-2">
              <ConnectedAccounts />
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button 
                  className="w-full justify-start gap-3 h-auto p-4"
                  onClick={() => setShowAIModal(true)}
                >
                  <Bot className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-medium">Create Post</div>
                    <div className="text-sm opacity-90">Compose a new social media post</div>
                  </div>
                </Button>

                <Button 
                  variant="outline"
                  className="w-full justify-start gap-3 h-auto p-4"
                >
                  <Bot className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-medium">AI Content Generator</div>
                    <div className="text-sm text-muted-foreground">Generate content with AI</div>
                  </div>
                </Button>

                <Button 
                  variant="outline"
                  className="w-full justify-start gap-3 h-auto p-4"
                >
                  <Calendar className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-medium">Schedule Posts</div>
                    <div className="text-sm text-muted-foreground">Plan your content calendar</div>
                  </div>
                </Button>

                <Button 
                  variant="outline"
                  className="w-full justify-start gap-3 h-auto p-4"
                >
                  <BarChart3 className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-medium">View Analytics</div>
                    <div className="text-sm text-muted-foreground">Check performance metrics</div>
                  </div>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Charts and Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <PerformanceChart />
            <RecentActivity />
          </div>

          {/* Upcoming Posts */}
          <UpcomingPosts posts={(scheduledPosts as any) || []} />
        </main>
      </div>

      <AIGeneratorModal 
        open={showAIModal} 
        onOpenChange={setShowAIModal} 
      />
    </div>
  );
}

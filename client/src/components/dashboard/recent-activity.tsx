import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle, Bot, Calendar, Link, AlertTriangle } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const activityIcons = {
  published: CheckCircle,
  ai_generated: Bot,
  scheduled: Calendar,
  connected: Link,
  error: AlertTriangle,
};

const activityColors = {
  published: "text-secondary",
  ai_generated: "text-accent",
  scheduled: "text-primary",
  connected: "text-secondary",
  error: "text-destructive",
};

// Mock activity data - replace with real data from API
const mockActivities = [
  {
    id: "1",
    type: "published",
    description: "Post 'Marketing Tips for 2024' published successfully",
    platforms: "Facebook, LinkedIn",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
  },
  {
    id: "2",
    type: "ai_generated",
    description: "AI generated 5 content suggestions for Instagram",
    platforms: "Instagram",
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
  },
  {
    id: "3",
    type: "scheduled",
    description: "3 posts scheduled for tomorrow",
    platforms: "Multiple platforms",
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
  },
  {
    id: "4",
    type: "connected",
    description: "New TikTok account connected successfully",
    platforms: "TikTok",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
  },
  {
    id: "5",
    type: "error",
    description: "Facebook posting limit reached for today",
    platforms: "Facebook",
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
  },
];

export function RecentActivity() {
  // In a real app, you'd fetch activity data from the API
  const activities = mockActivities;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.map((activity) => {
          const IconComponent = activityIcons[activity.type as keyof typeof activityIcons];
          const colorClass = activityColors[activity.type as keyof typeof activityColors];
          
          return (
            <div key={activity.id} className="flex items-start gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-muted mt-1`}>
                <IconComponent className={`w-4 h-4 ${colorClass}`} />
              </div>
              
              <div className="flex-1">
                <p className="text-sm text-foreground">{activity.description}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-muted-foreground">
                    {formatDistanceToNow(activity.timestamp, { addSuffix: true })}
                  </span>
                  <span className="text-xs text-muted-foreground">•</span>
                  <span className="text-xs text-primary">{activity.platforms}</span>
                </div>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

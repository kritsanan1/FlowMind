import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { useIsMobile } from "@/hooks/use-mobile";
import { Calendar, Clock, MoreHorizontal, Edit, Trash2, Eye } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { formatDistanceToNow } from "date-fns";
import { SiFacebook, SiInstagram, SiLinkedin, SiX } from "react-icons/si";

const platformIcons = {
  facebook: SiFacebook,
  instagram: SiInstagram,
  linkedin: SiLinkedin,
  twitter: SiX,
  x: SiX,
};

interface UpcomingPostsProps {
  posts: any[];
}

export function UpcomingPosts({ posts }: UpcomingPostsProps) {
  const isMobile = useIsMobile();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled":
        return "default";
      case "draft":
        return "secondary";
      case "failed":
        return "destructive";
      default:
        return "secondary";
    }
  };

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (date.getTime() - now.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return {
        date: 'Today',
        time: date.toLocaleTimeString('en-US', { 
          hour: 'numeric', 
          minute: '2-digit',
          hour12: true 
        })
      };
    } else if (diffInHours < 48) {
      return {
        date: 'Tomorrow',
        time: date.toLocaleTimeString('en-US', { 
          hour: 'numeric', 
          minute: '2-digit',
          hour12: true 
        })
      };
    } else {
      return {
        date: date.toLocaleDateString('en-US', { 
          month: 'short', 
          day: 'numeric' 
        }),
        time: date.toLocaleTimeString('en-US', { 
          hour: 'numeric', 
          minute: '2-digit',
          hour12: true 
        })
      };
    }
  };

  const handlePostAction = (postId: string, action: 'edit' | 'delete' | 'preview') => {
    console.log(`${action} post:`, postId);
  };

  // Assuming you have a loading state or useQuery hook that provides isLoading
  const isLoading = !posts; // Replace with actual loading state if available

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className={isMobile ? 'text-base' : 'text-lg'}>Upcoming Posts</CardTitle>
          <CardDescription className={isMobile ? 'text-xs' : 'text-sm'}>
            Your scheduled content
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-3 border rounded-lg animate-pulse space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                <div className="flex gap-2">
                  <div className="h-5 bg-gray-200 rounded w-16"></div>
                  <div className="h-5 bg-gray-200 rounded w-16"></div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className={`flex items-center justify-between ${isMobile ? 'text-base' : 'text-lg'}`}>
          Upcoming Posts
          {!isMobile && (
            <Button variant="outline" size="sm" onClick={() => window.location.href = '/schedule'}>
              <Calendar className="w-4 h-4 mr-2" />
              View Calendar
            </Button>
          )}
        </CardTitle>
        <CardDescription className={isMobile ? 'text-xs' : 'text-sm'}>
          Your scheduled content
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {posts && posts.length > 0 ? (
          posts.slice(0, isMobile ? 3 : 5).map((post) => { // Adjusted slice for mobile
            const { date, time } = formatDateTime(post.scheduledAt);

            return (
              <div 
                key={post.id} 
                className={`flex items-start justify-between p-3 border rounded-lg hover:bg-accent/50 transition-colors ${isMobile ? 'flex-col space-y-2 touch-target' : ''}`}
              >
                <div className="space-y-2 min-w-0 flex-1">
                  <p className={`font-medium line-clamp-2 ${isMobile ? 'text-sm' : 'text-base'}`}>
                    {post.title || "Untitled Post"}
                  </p>
                  <p className={`text-xs text-muted-foreground ${isMobile ? '' : 'mt-1'}`}>
                    {post.content?.substring(0, isMobile ? 50 : 100)}...
                  </p>

                  <div className={`flex flex-wrap items-center gap-2 text-muted-foreground ${isMobile ? 'text-xs' : 'text-sm'}`}>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{time}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {Array.isArray(post.platforms) ? post.platforms.slice(0, isMobile ? 2 : 3).map((platform: any, index: number) => {
                      const platformName = typeof platform === 'string' ? platform : platform.platform;
                      const IconComponent = platformIcons[platformName as keyof typeof platformIcons];

                      return (
                        <Badge 
                          key={index} 
                          variant={getStatusColor(post.status)} 
                          className={`capitalize ${isMobile ? 'text-xs px-2 py-1' : ''}`}
                        >
                          {IconComponent ? (
                            <IconComponent className="w-3 h-3 mr-1" />
                          ) : (
                            <span className="text-xs">{platformName[0].toUpperCase()}</span>
                          )}
                          {platformName}
                        </Badge>
                      );
                    }) : null}
                    {Array.isArray(post.platforms) && post.platforms.length > (isMobile ? 2 : 3) && (
                      <Badge variant="outline" className={isMobile ? 'text-xs px-2 py-1' : ''}>
                        +{post.platforms.length - (isMobile ? 2 : 3)}
                      </Badge>
                    )}
                  </div>
                </div>

                <div className={`flex items-center ${isMobile ? 'justify-end w-full' : ''}`}>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        className={`${isMobile ? 'h-8 w-8 p-0' : ''}`}
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handlePostAction(post.id, 'preview')}>
                        <Eye className="w-4 h-4 mr-2" />
                        Preview
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handlePostAction(post.id, 'edit')}>
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        onClick={() => handlePostAction(post.id, 'delete')}
                        className="text-destructive focus:text-destructive"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-8 space-y-3">
            <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto">
              <Calendar className="w-6 h-6 text-muted-foreground" />
            </div>
            <div>
              <p className={`font-medium ${isMobile ? 'text-sm' : 'text-base'}`}>
                No upcoming posts scheduled.
              </p>
              <p className={`text-muted-foreground ${isMobile ? 'text-xs' : 'text-sm'}`}>
                Schedule your first post to see it here
              </p>
            </div>
            <Button 
              variant="outline" 
              size={isMobile ? "sm" : "default"}
              onClick={() => window.location.href = '/compose'}
            >
              <Plus className="w-4 h-4 mr-2" />
              Schedule Your First Post
            </Button>
          </div>
        )}

        {posts && posts.length > 0 && (
          <Button 
            variant="ghost" 
            className={`w-full ${isMobile ? 'text-sm' : ''}`}
            onClick={() => window.location.href = '/schedule'}
          >
            View All Scheduled Posts
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Trash2, Calendar, Plus } from "lucide-react";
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

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Upcoming Posts</CardTitle>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Calendar className="w-4 h-4 mr-2" />
              View Calendar
            </Button>
            <Button size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Schedule New
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {posts?.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Content
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Platforms
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Scheduled
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                    Status
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {posts.map((post) => (
                  <tr key={post.id}>
                    <td className="py-4 px-4">
                      <div className="flex items-start gap-3">
                        {post.imageUrl && (
                          <img 
                            src={post.imageUrl} 
                            alt="Post preview" 
                            className="w-12 h-12 rounded-lg object-cover" 
                          />
                        )}
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            {post.title || "Untitled Post"}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                            {post.content?.substring(0, 100)}...
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex gap-2">
                        {Array.isArray(post.platforms) ? post.platforms.map((platform: any, index: number) => {
                          const platformName = typeof platform === 'string' ? platform : platform.platform;
                          const IconComponent = platformIcons[platformName as keyof typeof platformIcons];
                          
                          return (
                            <div key={index} className="w-6 h-6 rounded flex items-center justify-center bg-muted">
                              {IconComponent ? (
                                <IconComponent className="w-3 h-3" />
                              ) : (
                                <span className="text-xs">{platformName[0].toUpperCase()}</span>
                              )}
                            </div>
                          );
                        }) : null}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div>
                        <p className="text-sm text-foreground">
                          {post.scheduledAt ? formatDistanceToNow(new Date(post.scheduledAt), { addSuffix: true }) : "Not scheduled"}
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <Badge variant={getStatusColor(post.status)}>
                        {post.status}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-muted-foreground mb-4">No upcoming posts scheduled.</p>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Schedule Your First Post
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

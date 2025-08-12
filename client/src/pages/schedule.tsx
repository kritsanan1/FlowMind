import { useState } from "react";
import { Sidebar } from "@/components/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useIsMobile } from "@/hooks/use-mobile";
import { useToast } from "@/hooks/use-toast";
import {
  Calendar,
  Plus,
  Edit,
  Trash2,
  Target,
  Users,
  Clock,
  Play,
  Pause,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  MapPin,
  DollarSign,
  Tag,
  Zap,
} from "lucide-react";
import {
  SiFacebook,
  SiInstagram,
  SiLinkedin,
  SiYoutube,
  SiTiktok,
  SiTwitter,
} from "react-icons/si";
import {
  format,
  addDays,
  startOfWeek,
  addWeeks,
  isSameDay,
  parseISO,
} from "date-fns";

const platformIcons = {
  facebook: SiFacebook,
  instagram: SiInstagram,
  linkedin: SiLinkedin,
  twitter: SiTwitter,
  youtube: SiYoutube,
  tiktok: SiTiktok,
};

const platformColors = {
  facebook: "#1877F2",
  instagram: "#E4405F",
  linkedin: "#0A66C2",
  twitter: "#1DA1F2",
  youtube: "#FF0000",
  tiktok: "#000000",
};

const CAMPAIGN_STATUSES = [
  { id: "draft", name: "Draft", color: "gray" },
  { id: "active", name: "Active", color: "green" },
  { id: "paused", name: "Paused", color: "yellow" },
  { id: "completed", name: "Completed", color: "blue" },
];

export default function Schedule() {
  const isMobile = useIsMobile();
  const { toast } = useToast();

  // State for calendar view
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isCreateCampaignOpen, setIsCreateCampaignOpen] = useState(false);
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);

  // Campaign form state
  const [campaignForm, setCampaignForm] = useState({
    name: "",
    description: "",
    startDate: "",
    endDate: "",
    budget: "",
    targetAudience: "",
    goals: [] as string[],
    platforms: [] as string[],
    tags: [] as string[],
  });

  // Post form state
  const [postForm, setPostForm] = useState({
    content: "",
    platforms: [] as string[],
    scheduledAt: "",
    campaignId: "",
  });

  // Fetch campaigns
  const { data: campaigns, isLoading: loadingCampaigns } = useQuery({
    queryKey: ["/api/campaigns"],
  });

  // Fetch scheduled posts
  const { data: scheduledPosts, isLoading: loadingPosts } = useQuery({
    queryKey: ["/api/posts/scheduled"],
  });

  // Mock data for development
  const mockCampaigns = [
    {
      id: "1",
      name: "Q1 Product Launch",
      description: "Launch campaign for our new AI-powered features",
      status: "active",
      startDate: "2024-01-15",
      endDate: "2024-03-15",
      budget: 5000,
      platforms: ["facebook", "instagram", "linkedin"],
      postsCount: 12,
      engagement: 2400,
      reach: 18000,
    },
    {
      id: "2",
      name: "Brand Awareness Drive",
      description: "Increase brand visibility across all channels",
      status: "draft",
      startDate: "2024-02-01",
      endDate: "2024-04-30",
      budget: 3000,
      platforms: ["twitter", "youtube", "linkedin"],
      postsCount: 8,
      engagement: 1200,
      reach: 9500,
    },
    {
      id: "3",
      name: "Customer Success Stories",
      description: "Showcase customer testimonials and case studies",
      status: "active",
      startDate: "2024-01-01",
      endDate: "2024-12-31",
      budget: 2000,
      platforms: ["linkedin", "facebook"],
      postsCount: 24,
      engagement: 3600,
      reach: 15200,
    },
  ];

  const mockScheduledPosts = [
    {
      id: "1",
      content: "Exciting news about our Q1 features! 🚀",
      platforms: ["facebook", "instagram"],
      scheduledAt: "2024-01-20T14:00:00Z",
      campaignId: "1",
      status: "scheduled",
    },
    {
      id: "2",
      content: "Check out this amazing customer success story",
      platforms: ["linkedin"],
      scheduledAt: "2024-01-22T09:30:00Z",
      campaignId: "3",
      status: "scheduled",
    },
    {
      id: "3",
      content: "Behind the scenes of our product development",
      platforms: ["twitter", "youtube"],
      scheduledAt: "2024-01-24T16:15:00Z",
      campaignId: "2",
      status: "scheduled",
    },
  ];

  // Create campaign mutation
  const createCampaignMutation = useMutation({
    mutationFn: async (campaignData: any) => {
      const response = await fetch("/api/campaigns", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(campaignData),
      });
      if (!response.ok) throw new Error("Failed to create campaign");
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Campaign Created!",
        description: "Your campaign has been created successfully.",
      });
      setIsCreateCampaignOpen(false);
      setCampaignForm({
        name: "",
        description: "",
        startDate: "",
        endDate: "",
        budget: "",
        targetAudience: "",
        goals: [],
        platforms: [],
        tags: [],
      });
    },
    onError: () => {
      toast({
        title: "Creation Failed",
        description: "Unable to create campaign.",
        variant: "destructive",
      });
    },
  });

  // Schedule post mutation
  const schedulePostMutation = useMutation({
    mutationFn: async (postData: any) => {
      const response = await fetch("/api/posts/schedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postData),
      });
      if (!response.ok) throw new Error("Failed to schedule post");
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Post Scheduled!",
        description: "Your post has been scheduled successfully.",
      });
      setIsCreatePostOpen(false);
      setPostForm({
        content: "",
        platforms: [],
        scheduledAt: "",
        campaignId: "",
      });
    },
    onError: () => {
      toast({
        title: "Scheduling Failed",
        description: "Unable to schedule post.",
        variant: "destructive",
      });
    },
  });

  const getWeekDays = (date: Date) => {
    const start = startOfWeek(date);
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  };

  const getPostsForDate = (date: Date) => {
    return mockScheduledPosts.filter((post) =>
      isSameDay(parseISO(post.scheduledAt), date)
    );
  };

  const getCampaignById = (id: string) => {
    return mockCampaigns.find((campaign) => campaign.id === id);
  };

  const weekDays = getWeekDays(currentWeek);

  const CampaignCard = ({ campaign }: { campaign: any }) => {
    const status = CAMPAIGN_STATUSES.find((s) => s.id === campaign.status);

    return (
      <Card className="hover:shadow-md transition-shadow">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">{campaign.name}</CardTitle>
            <Badge
              variant="secondary"
              style={{ backgroundColor: `var(--${status?.color}-100)` }}
            >
              {status?.name}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            {campaign.description}
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Budget</p>
              <p className="font-semibold flex items-center gap-1">
                <DollarSign className="h-3 w-3" />$
                {campaign.budget?.toLocaleString()}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Posts</p>
              <p className="font-semibold">{campaign.postsCount}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Reach</p>
              <p className="font-semibold">
                {campaign.reach?.toLocaleString()}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Engagement</p>
              <p className="font-semibold">
                {campaign.engagement?.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs text-muted-foreground">Platforms</p>
            <div className="flex gap-1">
              {campaign.platforms?.map((platform: string) => {
                const Icon =
                  platformIcons[platform as keyof typeof platformIcons];
                return (
                  <div
                    key={platform}
                    className="w-6 h-6 rounded flex items-center justify-center"
                    style={{
                      backgroundColor:
                        platformColors[
                          platform as keyof typeof platformColors
                        ] + "20",
                    }}
                  >
                    <Icon
                      className="w-3 h-3"
                      style={{
                        color:
                          platformColors[
                            platform as keyof typeof platformColors
                          ],
                      }}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex gap-2 mt-4">
            <Button size="sm" variant="outline" className="flex-1">
              <Edit className="h-3 w-3 mr-1" />
              Edit
            </Button>
            <Button size="sm" variant="outline" className="flex-1">
              <BarChart3 className="h-3 w-3 mr-1" />
              Analytics
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="flex h-screen bg-background">
      {!isMobile && <Sidebar />}

      <div className="flex-1 flex flex-col overflow-hidden">
        <header
          className={`bg-card shadow-sm border-b border-border px-6 py-4 ${isMobile ? "pt-16" : ""}`}
        >
          <div className="flex items-center justify-between">
            <div>
              <h1
                className={`font-display font-bold text-foreground ${isMobile ? "text-xl" : "text-2xl"}`}
              >
                Campaign Management & Schedule
              </h1>
              <p
                className={`text-muted-foreground ${isMobile ? "text-sm" : "text-base"}`}
              >
                Plan campaigns and schedule your content calendar
              </p>
            </div>

            <div className="flex gap-2">
              <Dialog
                open={isCreateCampaignOpen}
                onOpenChange={setIsCreateCampaignOpen}
              >
                <DialogTrigger asChild>
                  <Button size="sm">
                    <Plus className="h-4 w-4 mr-1" />
                    New Campaign
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Create New Campaign</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="campaign-name">Campaign Name</Label>
                      <Input
                        id="campaign-name"
                        value={campaignForm.name}
                        onChange={(e) =>
                          setCampaignForm((prev) => ({
                            ...prev,
                            name: e.target.value,
                          }))
                        }
                        placeholder="Enter campaign name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="campaign-description">Description</Label>
                      <Textarea
                        id="campaign-description"
                        value={campaignForm.description}
                        onChange={(e) =>
                          setCampaignForm((prev) => ({
                            ...prev,
                            description: e.target.value,
                          }))
                        }
                        placeholder="Campaign description"
                        rows={3}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="start-date">Start Date</Label>
                        <Input
                          id="start-date"
                          type="date"
                          value={campaignForm.startDate}
                          onChange={(e) =>
                            setCampaignForm((prev) => ({
                              ...prev,
                              startDate: e.target.value,
                            }))
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="end-date">End Date</Label>
                        <Input
                          id="end-date"
                          type="date"
                          value={campaignForm.endDate}
                          onChange={(e) =>
                            setCampaignForm((prev) => ({
                              ...prev,
                              endDate: e.target.value,
                            }))
                          }
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="budget">Budget ($)</Label>
                      <Input
                        id="budget"
                        type="number"
                        value={campaignForm.budget}
                        onChange={(e) =>
                          setCampaignForm((prev) => ({
                            ...prev,
                            budget: e.target.value,
                          }))
                        }
                        placeholder="0"
                      />
                    </div>
                    <Button
                      onClick={() =>
                        createCampaignMutation.mutate(campaignForm)
                      }
                      disabled={createCampaignMutation.isPending}
                      className="w-full"
                    >
                      {createCampaignMutation.isPending
                        ? "Creating..."
                        : "Create Campaign"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>

              <Dialog
                open={isCreatePostOpen}
                onOpenChange={setIsCreatePostOpen}
              >
                <DialogTrigger asChild>
                  <Button size="sm" variant="outline">
                    <Calendar className="h-4 w-4 mr-1" />
                    Schedule Post
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Schedule New Post</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="post-content">Content</Label>
                      <Textarea
                        id="post-content"
                        value={postForm.content}
                        onChange={(e) =>
                          setPostForm((prev) => ({
                            ...prev,
                            content: e.target.value,
                          }))
                        }
                        placeholder="Write your post content..."
                        rows={4}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="campaign-select">Campaign</Label>
                      <Select
                        value={postForm.campaignId}
                        onValueChange={(value) =>
                          setPostForm((prev) => ({
                            ...prev,
                            campaignId: value,
                          }))
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select campaign" />
                        </SelectTrigger>
                        <SelectContent>
                          {mockCampaigns.map((campaign) => (
                            <SelectItem key={campaign.id} value={campaign.id}>
                              {campaign.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="schedule-time">Schedule Time</Label>
                      <Input
                        id="schedule-time"
                        type="datetime-local"
                        value={postForm.scheduledAt}
                        onChange={(e) =>
                          setPostForm((prev) => ({
                            ...prev,
                            scheduledAt: e.target.value,
                          }))
                        }
                        min={new Date().toISOString().slice(0, 16)}
                      />
                    </div>
                    <Button
                      onClick={() => schedulePostMutation.mutate(postForm)}
                      disabled={schedulePostMutation.isPending}
                      className="w-full"
                    >
                      {schedulePostMutation.isPending
                        ? "Scheduling..."
                        : "Schedule Post"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </header>

        <main
          className={`flex-1 overflow-y-auto p-6 ${isMobile ? "pb-20" : ""}`}
        >
          <Tabs defaultValue="campaigns" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
              <TabsTrigger value="calendar">Content Calendar</TabsTrigger>
            </TabsList>

            <TabsContent value="campaigns" className="space-y-6">
              {/* Active Campaigns Grid */}
              <div
                className={`grid gap-6 ${isMobile ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-2 xl:grid-cols-3"}`}
              >
                {mockCampaigns.map((campaign) => (
                  <CampaignCard key={campaign.id} campaign={campaign} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="calendar" className="space-y-6">
              {/* Calendar Header */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5" />
                      Content Calendar
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          setCurrentWeek(addWeeks(currentWeek, -1))
                        }
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </Button>
                      <span className="text-sm font-medium">
                        {format(weekDays[0], "MMM dd")} -{" "}
                        {format(weekDays[6], "MMM dd, yyyy")}
                      </span>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setCurrentWeek(addWeeks(currentWeek, 1))}
                      >
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Week View */}
                  <div className="grid grid-cols-7 gap-1">
                    {weekDays.map((day) => {
                      const posts = getPostsForDate(day);
                      const isToday = isSameDay(day, new Date());

                      return (
                        <div
                          key={day.toISOString()}
                          className={`min-h-32 p-2 border rounded-lg ${isToday ? "bg-primary/5 border-primary" : "bg-muted/30"}`}
                        >
                          <div className="text-xs font-medium mb-2">
                            {format(day, "EEE dd")}
                          </div>
                          <div className="space-y-1">
                            {posts.map((post) => {
                              const campaign = getCampaignById(post.campaignId);
                              return (
                                <div
                                  key={post.id}
                                  className="text-xs p-2 bg-card rounded border cursor-pointer hover:shadow-sm"
                                >
                                  <div className="font-medium truncate mb-1">
                                    {post.content.slice(0, 30)}...
                                  </div>
                                  <div className="flex items-center gap-1 mb-1">
                                    {post.platforms.map((platform) => {
                                      const Icon =
                                        platformIcons[
                                          platform as keyof typeof platformIcons
                                        ];
                                      return (
                                        <Icon
                                          key={platform}
                                          className="w-3 h-3"
                                          style={{
                                            color:
                                              platformColors[
                                                platform as keyof typeof platformColors
                                              ],
                                          }}
                                        />
                                      );
                                    })}
                                  </div>
                                  <div className="text-muted-foreground">
                                    {format(
                                      parseISO(post.scheduledAt),
                                      "HH:mm"
                                    )}
                                  </div>
                                  {campaign && (
                                    <div className="text-muted-foreground text-xs">
                                      {campaign.name}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}

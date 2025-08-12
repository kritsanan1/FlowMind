import { useState } from "react";
import { Sidebar } from "@/components/sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQuery } from "@tanstack/react-query";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  ComposedChart,
  Scatter,
  ScatterChart,
  RadialBarChart,
  RadialBar,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  Users,
  MessageSquare,
  Share2,
  Heart,
  Eye,
  MousePointer,
  Calendar,
  Filter,
  Download,
  RefreshCw,
  Target,
  Award,
  Clock,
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
  subDays,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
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

const TIME_RANGES = [
  { id: "7d", name: "Last 7 days" },
  { id: "30d", name: "Last 30 days" },
  { id: "90d", name: "Last 90 days" },
  { id: "6m", name: "Last 6 months" },
  { id: "1y", name: "Last year" },
];

export default function Analytics() {
  const isMobile = useIsMobile();
  const [timeRange, setTimeRange] = useState("30d");
  const [selectedPlatform, setSelectedPlatform] = useState("all");

  // Fetch analytics data
  const {
    data: analytics,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["/api/analytics", timeRange, selectedPlatform],
    refetchInterval: 60000, // Refresh every minute
  });

  const { data: platforms } = useQuery({
    queryKey: ["/api/analytics/platforms"],
  });

  // Mock comprehensive analytics data
  const mockData = {
    overview: {
      totalPosts: 156,
      totalImpressions: 45200,
      totalEngagement: 3420,
      totalClicks: 890,
      engagementRate: 7.6,
      clickThroughRate: 1.97,
      followerGrowth: 12.5,
      topPerformingPost: "Q4 Product Launch Announcement",
    },

    // Weekly performance data
    weeklyData: [
      {
        date: "2024-01-01",
        impressions: 5200,
        engagement: 420,
        clicks: 89,
        posts: 8,
      },
      {
        date: "2024-01-02",
        impressions: 6100,
        engagement: 510,
        clicks: 105,
        posts: 12,
      },
      {
        date: "2024-01-03",
        impressions: 4800,
        engagement: 380,
        clicks: 72,
        posts: 6,
      },
      {
        date: "2024-01-04",
        impressions: 7300,
        engagement: 650,
        clicks: 134,
        posts: 15,
      },
      {
        date: "2024-01-05",
        impressions: 5900,
        engagement: 470,
        clicks: 98,
        posts: 10,
      },
      {
        date: "2024-01-06",
        impressions: 6800,
        engagement: 580,
        clicks: 118,
        posts: 11,
      },
      {
        date: "2024-01-07",
        impressions: 5400,
        engagement: 410,
        clicks: 85,
        posts: 9,
      },
    ],

    // Platform breakdown
    platformData: [
      {
        platform: "facebook",
        impressions: 15400,
        engagement: 1200,
        followers: 2800,
        growth: 8.2,
      },
      {
        platform: "instagram",
        impressions: 12200,
        engagement: 980,
        followers: 1900,
        growth: 15.7,
      },
      {
        platform: "linkedin",
        impressions: 8900,
        engagement: 720,
        followers: 1200,
        growth: 6.3,
      },
      {
        platform: "twitter",
        impressions: 6100,
        engagement: 420,
        followers: 950,
        growth: 4.1,
      },
      {
        platform: "youtube",
        impressions: 2600,
        engagement: 100,
        followers: 580,
        growth: 22.1,
      },
    ],

    // Content performance
    contentTypes: [
      { type: "Video", posts: 45, engagement: 1250, avgEngagement: 27.8 },
      { type: "Image", posts: 67, engagement: 1020, avgEngagement: 15.2 },
      { type: "Text", posts: 34, engagement: 680, avgEngagement: 20.0 },
      { type: "Carousel", posts: 10, engagement: 470, avgEngagement: 47.0 },
    ],

    // Best posting times
    postingTimes: [
      { hour: "9:00", engagement: 85 },
      { hour: "12:00", engagement: 120 },
      { hour: "15:00", engagement: 95 },
      { hour: "18:00", engagement: 140 },
      { hour: "21:00", engagement: 110 },
    ],

    // Top posts
    topPosts: [
      {
        id: 1,
        content: "Exciting product launch announcement! 🚀",
        platform: "instagram",
        engagement: 450,
        reach: 2800,
        publishedAt: "2024-01-15T14:30:00Z",
      },
      {
        id: 2,
        content: "Behind the scenes: How we built our latest feature",
        platform: "linkedin",
        engagement: 320,
        reach: 1900,
        publishedAt: "2024-01-14T09:15:00Z",
      },
      {
        id: 3,
        content: "Customer success story that will inspire you!",
        platform: "facebook",
        engagement: 280,
        reach: 2100,
        publishedAt: "2024-01-13T16:45:00Z",
      },
    ],
  };

  const StatCard = ({ title, value, change, icon: Icon, format = "" }: any) => {
    const isPositive = change > 0;
    const TrendIcon = isPositive ? TrendingUp : TrendingDown;

    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                {title}
              </p>
              <p className="text-2xl font-bold text-foreground mt-1">
                {format}
                {typeof value === "number" ? value.toLocaleString() : value}
              </p>
              <p
                className={`text-sm mt-1 flex items-center gap-1 ${isPositive ? "text-green-600" : "text-red-600"}`}
              >
                <TrendIcon className="w-3 h-3" />
                {Math.abs(change)}% from last period
              </p>
            </div>
            <div className="bg-primary/10 p-3 rounded-lg">
              <Icon className="w-6 h-6 text-primary" />
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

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

      <div className="flex-1 flex flex-col overflow-hidden">
        <header
          className={`bg-card shadow-sm border-b border-border px-6 py-4 ${isMobile ? "pt-16" : ""}`}
        >
          <div className="flex items-center justify-between">
            <div>
              <h1
                className={`font-display font-bold text-foreground ${isMobile ? "text-xl" : "text-2xl"}`}
              >
                Performance Analytics
              </h1>
              <p
                className={`text-muted-foreground ${isMobile ? "text-sm" : "text-base"}`}
              >
                Track your social media performance and insights
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button onClick={() => refetch()} size="sm" variant="outline">
                <RefreshCw className="h-4 w-4 mr-1" />
                Refresh
              </Button>
              <Button size="sm" variant="outline">
                <Download className="h-4 w-4 mr-1" />
                Export
              </Button>
            </div>
          </div>
        </header>

        <main
          className={`flex-1 overflow-y-auto p-6 ${isMobile ? "pb-20" : ""}`}
        >
          <div className="space-y-6">
            {/* Filters */}
            <div className="flex flex-wrap gap-4">
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TIME_RANGES.map((range) => (
                    <SelectItem key={range.id} value={range.id}>
                      {range.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={selectedPlatform}
                onValueChange={setSelectedPlatform}
              >
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Platforms</SelectItem>
                  <SelectItem value="facebook">Facebook</SelectItem>
                  <SelectItem value="instagram">Instagram</SelectItem>
                  <SelectItem value="linkedin">LinkedIn</SelectItem>
                  <SelectItem value="twitter">Twitter</SelectItem>
                  <SelectItem value="youtube">YouTube</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Key Metrics */}
            <div
              className={`grid gap-4 ${isMobile ? "grid-cols-2" : "grid-cols-2 md:grid-cols-4"}`}
            >
              <StatCard
                title="Total Impressions"
                value={mockData.overview.totalImpressions}
                change={12.5}
                icon={Eye}
              />
              <StatCard
                title="Total Engagement"
                value={mockData.overview.totalEngagement}
                change={8.3}
                icon={Heart}
              />
              <StatCard
                title="Click-Through Rate"
                value={mockData.overview.clickThroughRate}
                change={-2.1}
                icon={MousePointer}
                format="%"
              />
              <StatCard
                title="Follower Growth"
                value={mockData.overview.followerGrowth}
                change={15.7}
                icon={Users}
                format="%"
              />
            </div>

            <Tabs defaultValue="overview" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="platforms">Platforms</TabsTrigger>
                <TabsTrigger value="content">Content</TabsTrigger>
                <TabsTrigger value="audience">Audience</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                {/* Performance Trends */}
                <Card>
                  <CardHeader>
                    <CardTitle>Performance Trends</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={mockData.weeklyData}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            className="opacity-30"
                          />
                          <XAxis
                            dataKey="date"
                            tickFormatter={(value) =>
                              format(new Date(value), "MM/dd")
                            }
                            fontSize={isMobile ? 10 : 12}
                          />
                          <YAxis yAxisId="left" fontSize={isMobile ? 10 : 12} />
                          <YAxis
                            yAxisId="right"
                            orientation="right"
                            fontSize={isMobile ? 10 : 12}
                          />
                          <Tooltip
                            labelFormatter={(value) =>
                              format(new Date(value), "MMM dd, yyyy")
                            }
                            contentStyle={{
                              backgroundColor: "hsl(var(--card))",
                              border: "1px solid hsl(var(--border))",
                              borderRadius: "8px",
                            }}
                          />
                          <Legend />
                          <Bar
                            yAxisId="left"
                            dataKey="impressions"
                            fill="#3B82F6"
                            name="Impressions"
                          />
                          <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="engagement"
                            stroke="#10B981"
                            strokeWidth={3}
                            name="Engagement"
                          />
                          <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="clicks"
                            stroke="#F59E0B"
                            strokeWidth={2}
                            name="Clicks"
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Top Performing Posts */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="h-5 w-5" />
                      Top Performing Posts
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mockData.topPosts.map((post) => {
                        const PlatformIcon =
                          platformIcons[
                            post.platform as keyof typeof platformIcons
                          ];
                        return (
                          <div
                            key={post.id}
                            className="flex items-center justify-between p-4 bg-muted rounded-lg"
                          >
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <PlatformIcon
                                  className="h-4 w-4"
                                  style={{
                                    color:
                                      platformColors[
                                        post.platform as keyof typeof platformColors
                                      ],
                                  }}
                                />
                                <span className="text-sm text-muted-foreground capitalize">
                                  {post.platform}
                                </span>
                                <span className="text-sm text-muted-foreground">
                                  {format(
                                    new Date(post.publishedAt),
                                    "MMM dd, yyyy"
                                  )}
                                </span>
                              </div>
                              <p className="font-medium mb-2">{post.content}</p>
                              <div className="flex gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <Heart className="h-3 w-3" />
                                  {post.engagement} engagements
                                </span>
                                <span className="flex items-center gap-1">
                                  <Eye className="h-3 w-3" />
                                  {post.reach} reach
                                </span>
                              </div>
                            </div>
                            <Badge variant="secondary">
                              Top {mockData.topPosts.indexOf(post) + 1}
                            </Badge>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="platforms" className="space-y-6">
                {/* Platform Comparison */}
                <Card>
                  <CardHeader>
                    <CardTitle>Platform Performance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={mockData.platformData}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            className="opacity-30"
                          />
                          <XAxis
                            dataKey="platform"
                            tickFormatter={(value) =>
                              value.charAt(0).toUpperCase() + value.slice(1)
                            }
                            fontSize={isMobile ? 10 : 12}
                          />
                          <YAxis fontSize={isMobile ? 10 : 12} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "hsl(var(--card))",
                              border: "1px solid hsl(var(--border))",
                              borderRadius: "8px",
                            }}
                          />
                          <Legend />
                          <Bar
                            dataKey="impressions"
                            fill="#3B82F6"
                            name="Impressions"
                          />
                          <Bar
                            dataKey="engagement"
                            fill="#10B981"
                            name="Engagement"
                          />
                          <Bar
                            dataKey="followers"
                            fill="#F59E0B"
                            name="Followers"
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Platform Growth */}
                <div className="grid gap-6 md:grid-cols-2">
                  {mockData.platformData.map((platform) => {
                    const PlatformIcon =
                      platformIcons[
                        platform.platform as keyof typeof platformIcons
                      ];
                    return (
                      <Card key={platform.platform}>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2">
                            <PlatformIcon
                              className="h-5 w-5"
                              style={{
                                color:
                                  platformColors[
                                    platform.platform as keyof typeof platformColors
                                  ],
                              }}
                            />
                            {platform.platform.charAt(0).toUpperCase() +
                              platform.platform.slice(1)}
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <p className="text-muted-foreground">
                                Impressions
                              </p>
                              <p className="font-semibold">
                                {platform.impressions.toLocaleString()}
                              </p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">
                                Engagement
                              </p>
                              <p className="font-semibold">
                                {platform.engagement.toLocaleString()}
                              </p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Followers</p>
                              <p className="font-semibold">
                                {platform.followers.toLocaleString()}
                              </p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Growth</p>
                              <p className="font-semibold text-green-600">
                                +{platform.growth}%
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </TabsContent>

              <TabsContent value="content" className="space-y-6">
                {/* Content Type Performance */}
                <Card>
                  <CardHeader>
                    <CardTitle>Content Type Performance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={mockData.contentTypes}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ type, avgEngagement }) =>
                              `${type}: ${avgEngagement}% avg`
                            }
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="engagement"
                          >
                            {mockData.contentTypes.map((entry, index) => (
                              <Cell
                                key={`cell-${index}`}
                                fill={
                                  ["#3B82F6", "#10B981", "#F59E0B", "#EF4444"][
                                    index
                                  ]
                                }
                              />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Best Posting Times */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5" />
                      Best Posting Times
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={mockData.postingTimes}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            className="opacity-30"
                          />
                          <XAxis dataKey="hour" fontSize={isMobile ? 10 : 12} />
                          <YAxis fontSize={isMobile ? 10 : 12} />
                          <Tooltip />
                          <Bar
                            dataKey="engagement"
                            fill="#10B981"
                            radius={[4, 4, 0, 0]}
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="audience" className="space-y-6">
                {/* Audience Insights Placeholder */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5" />
                      Audience Demographics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-12">
                      <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">
                        Audience insights will be available with more data
                        collection
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
}

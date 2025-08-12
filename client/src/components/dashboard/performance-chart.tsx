
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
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
  Cell
} from 'recharts';
import { 
  SiFacebook, 
  SiInstagram, 
  SiLinkedin, 
  SiYoutube,
  SiTiktok
} from 'react-icons/si';
import { X } from 'lucide-react';

const platformIcons = {
  facebook: SiFacebook,
  instagram: SiInstagram,
  linkedin: SiLinkedin,
  twitter: X,
  youtube: SiYoutube,
  tiktok: SiTiktok,
};

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export function PerformanceChart() {
  const isMobile = useIsMobile();

  const { data: analytics, isLoading } = useQuery({
    queryKey: ["/api/analytics"],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  const { data: mobileAnalytics } = useQuery({
    queryKey: ["/api/mobile-analytics"],
    enabled: isMobile,
    refetchInterval: 60000, // Refresh every minute
  });

  // Mock data for development - replace with real data from analytics
  const mockEngagementData = [
    { name: 'Mon', posts: 4, likes: 120, shares: 45, comments: 23 },
    { name: 'Tue', posts: 6, likes: 180, shares: 67, comments: 34 },
    { name: 'Wed', posts: 3, likes: 95, shares: 28, comments: 15 },
    { name: 'Thu', posts: 8, likes: 240, shares: 89, comments: 56 },
    { name: 'Fri', posts: 5, likes: 150, shares: 55, comments: 32 },
    { name: 'Sat', posts: 7, likes: 210, shares: 78, comments: 45 },
    { name: 'Sun', posts: 4, likes: 130, shares: 42, comments: 28 },
  ];

  const mockPlatformData = [
    { name: 'Facebook', value: 35, color: '#1877F2' },
    { name: 'Instagram', value: 28, color: '#E4405F' },
    { name: 'LinkedIn', value: 20, color: '#0A66C2' },
    { name: 'Twitter', value: 12, color: '#1DA1F2' },
    { name: 'TikTok', value: 5, color: '#000000' },
  ];

  if (isLoading) {
    return (
      <Card className="col-span-full">
        <CardHeader>
          <CardTitle>Performance Analytics</CardTitle>
          <CardDescription>Loading analytics data...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Engagement Overview Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Weekly Engagement Overview
            {isMobile && (
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                Mobile View
              </span>
            )}
          </CardTitle>
          <CardDescription>
            Posts, likes, shares, and comments over the past week
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockEngagementData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis 
                  dataKey="name" 
                  fontSize={isMobile ? 10 : 12}
                  tickMargin={isMobile ? 5 : 10}
                />
                <YAxis fontSize={isMobile ? 10 : 12} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                    fontSize: isMobile ? '12px' : '14px',
                  }}
                />
                <Legend fontSize={isMobile ? 10 : 12} />
                <Bar dataKey="likes" fill="#3B82F6" name="Likes" radius={[2, 2, 0, 0]} />
                <Bar dataKey="shares" fill="#10B981" name="Shares" radius={[2, 2, 0, 0]} />
                <Bar dataKey="comments" fill="#F59E0B" name="Comments" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className={`grid gap-6 ${isMobile ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-2'}`}>
        {/* Platform Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Platform Distribution</CardTitle>
            <CardDescription>Engagement across different platforms</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={mockPlatformData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => 
                      isMobile ? `${(percent * 100).toFixed(0)}%` : `${name} ${(percent * 100).toFixed(0)}%`
                    }
                    outerRadius={isMobile ? 60 : 80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {mockPlatformData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                      fontSize: isMobile ? '12px' : '14px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Performance Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Performance Trends</CardTitle>
            <CardDescription>Engagement rate over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mockEngagementData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis 
                    dataKey="name" 
                    fontSize={isMobile ? 10 : 12}
                    tickMargin={isMobile ? 5 : 10}
                  />
                  <YAxis fontSize={isMobile ? 10 : 12} />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                      fontSize: isMobile ? '12px' : '14px',
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="likes" 
                    stroke="#3B82F6" 
                    strokeWidth={isMobile ? 2 : 3}
                    dot={{ r: isMobile ? 3 : 4 }}
                    name="Likes"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="shares" 
                    stroke="#10B981" 
                    strokeWidth={isMobile ? 2 : 3}
                    dot={{ r: isMobile ? 3 : 4 }}
                    name="Shares"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Mobile-specific performance metrics */}
      {isMobile && mobileAnalytics && (
        <Card>
          <CardHeader>
            <CardTitle>Mobile Performance</CardTitle>
            <CardDescription>App performance on your device</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="space-y-1">
                <p className="text-muted-foreground">Page Load Time</p>
                <p className="font-semibold">{mobileAnalytics.pageLoadTime?.toFixed(2)}s</p>
              </div>
              <div className="space-y-1">
                <p className="text-muted-foreground">Connection</p>
                <p className="font-semibold capitalize">{mobileAnalytics.deviceInfo?.connectionType}</p>
              </div>
              <div className="space-y-1">
                <p className="text-muted-foreground">Screen Size</p>
                <p className="font-semibold">
                  {mobileAnalytics.deviceInfo?.screenWidth}×{mobileAnalytics.deviceInfo?.screenHeight}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-muted-foreground">Core Web Vitals</p>
                <div className="text-xs space-y-1">
                  <p>LCP: {mobileAnalytics.coreWebVitals?.lcp?.toFixed(2)}s</p>
                  <p>CLS: {mobileAnalytics.coreWebVitals?.cls?.toFixed(3)}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

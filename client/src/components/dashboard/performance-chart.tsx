import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { SiFacebook, SiInstagram, SiLinkedin, SiTwitter } from 'react-icons/si';

// Assuming isMobile and mobileAnalytics are passed as props or derived from context
// For the purpose of this example, they are declared but not defined.
// In a real application, these would need proper implementation.
// declare const isMobile: boolean; // This declaration is now handled within the component
declare const mobileAnalytics: {
  avgPageLoadTime: number;
  avgCoreWebVitals: {
    lcp: number;
    cls: number;
  };
} | null;


export function PerformanceChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { data: analytics } = useQuery({
    queryKey: ["/api/analytics"],
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Set canvas size
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    // Sample data - replace with real analytics data
    const data = [
      { week: 'Week 1', likes: 320, comments: 45, shares: 25 },
      { week: 'Week 2', likes: 450, comments: 62, shares: 35 },
      { week: 'Week 3', likes: 380, comments: 55, shares: 30 },
      { week: 'Week 4', likes: 520, comments: 78, shares: 42 },
    ];

    const width = rect.width;
    const height = rect.height;
    const padding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;

    // Find max value for scaling
    const maxValue = Math.max(...data.flatMap(d => [d.likes, d.comments, d.shares]));

    // Draw axes
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();

    // Draw data lines
    const colors = ['#6C5CE7', '#00B894', '#FDCB6E'];
    const datasets = [
      data.map(d => d.likes),
      data.map(d => d.comments),
      data.map(d => d.shares),
    ];

    datasets.forEach((dataset, index) => {
      ctx.strokeStyle = colors[index];
      ctx.lineWidth = 2;
      ctx.beginPath();

      dataset.forEach((value, i) => {
        const x = padding + (i / (dataset.length - 1)) * chartWidth;
        const y = height - padding - (value / maxValue) * chartHeight;

        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      });

      ctx.stroke();
    });

    // Draw week labels
    ctx.fillStyle = '#6b7280';
    ctx.font = '12px Inter';
    ctx.textAlign = 'center';
    data.forEach((d, i) => {
      const x = padding + (i / (data.length - 1)) * chartWidth;
      ctx.fillText(d.week, x, height - padding + 20);
    });

  }, [analytics]);

  const platformIcons = {
    facebook: <SiFacebook className="w-4 h-4" />,
    instagram: <SiInstagram className="w-4 h-4" />,
    linkedin: <SiLinkedin className="w-4 h-4" />,
    twitter: <SiTwitter className="w-4 h-4" />
  };

  const isMobile = window.innerWidth < 768;

  return (
    <Card className="mobile-scroll">
      <CardHeader className="pb-4">
        <CardTitle className={isMobile ? "text-fluid-lg" : "text-lg"}>
          Performance Overview
        </CardTitle>
        <CardDescription className={isMobile ? "text-fluid-sm" : "text-sm"}>
          {isMobile ? "Engagement metrics" : "Social media engagement metrics"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <canvas
          ref={canvasRef}
          className={`w-full rounded border ${isMobile ? 'h-48' : 'h-64'}`}
        />

        {/* Mobile performance summary */}
        {isMobile && mobileAnalytics && (
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            <div className="p-2 bg-muted rounded">
              <div className="text-xs text-muted-foreground">Load Time</div>
              <div className="font-semibold text-sm">{mobileAnalytics.avgPageLoadTime}s</div>
            </div>
            <div className="p-2 bg-muted rounded">
              <div className="text-xs text-muted-foreground">LCP</div>
              <div className="font-semibold text-sm">{mobileAnalytics.avgCoreWebVitals.lcp}s</div>
            </div>
            <div className="p-2 bg-muted rounded">
              <div className="text-xs text-muted-foreground">CLS</div>
              <div className="font-semibold text-sm">{mobileAnalytics.avgCoreWebVitals.cls}</div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
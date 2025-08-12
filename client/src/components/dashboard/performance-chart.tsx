import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef } from "react";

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

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Engagement Overview</CardTitle>
            <CardDescription>Track your social media performance</CardDescription>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">7 Days</Button>
            <Button size="sm">30 Days</Button>
            <Button variant="outline" size="sm">90 Days</Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="relative">
          <canvas 
            ref={canvasRef}
            className="w-full h-64"
            style={{ width: '100%', height: '256px' }}
          />
          
          {/* Legend */}
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-primary rounded-full"></div>
              <span className="text-sm text-muted-foreground">Likes</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-secondary rounded-full"></div>
              <span className="text-sm text-muted-foreground">Comments</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-accent rounded-full"></div>
              <span className="text-sm text-muted-foreground">Shares</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}


interface CoreWebVitals {
  lcp: number; // Largest Contentful Paint
  cls: number; // Cumulative Layout Shift
  fid: number; // First Input Delay
}

interface MobileMetrics {
  userId: string;
  pageLoadTime: number;
  coreWebVitals: CoreWebVitals;
  deviceInfo: {
    userAgent: string;
    screenWidth: number;
    screenHeight: number;
    connectionType?: string;
  };
  timestamp: Date;
}

export class MobileAnalyticsService {
  private metrics: MobileMetrics[] = [];

  async trackMobileMetrics(metrics: MobileMetrics): Promise<void> {
    try {
      // Store metrics (in production, save to database)
      this.metrics.push(metrics);
      
      // Log performance issues
      if (metrics.pageLoadTime > 3) {
        console.warn(`Slow page load detected: ${metrics.pageLoadTime}s for user ${metrics.userId}`);
      }
      
      if (metrics.coreWebVitals.lcp > 2.5) {
        console.warn(`Poor LCP detected: ${metrics.coreWebVitals.lcp}s for user ${metrics.userId}`);
      }
      
      if (metrics.coreWebVitals.cls > 0.1) {
        console.warn(`High CLS detected: ${metrics.coreWebVitals.cls} for user ${metrics.userId}`);
      }
    } catch (error) {
      console.error('Error tracking mobile metrics:', error);
    }
  }

  async getUserMobileAnalytics(userId: string): Promise<{
    avgPageLoadTime: number;
    avgCoreWebVitals: CoreWebVitals;
    totalSessions: number;
    deviceBreakdown: Record<string, number>;
  } | null> {
    try {
      const userMetrics = this.metrics.filter(m => m.userId === userId);
      
      if (userMetrics.length === 0) {
        return null;
      }

      const avgPageLoadTime = userMetrics.reduce((sum, m) => sum + m.pageLoadTime, 0) / userMetrics.length;
      
      const avgCoreWebVitals = {
        lcp: userMetrics.reduce((sum, m) => sum + m.coreWebVitals.lcp, 0) / userMetrics.length,
        cls: userMetrics.reduce((sum, m) => sum + m.coreWebVitals.cls, 0) / userMetrics.length,
        fid: userMetrics.reduce((sum, m) => sum + m.coreWebVitals.fid, 0) / userMetrics.length,
      };

      const deviceBreakdown: Record<string, number> = {};
      userMetrics.forEach(m => {
        const deviceKey = `${m.deviceInfo.screenWidth}x${m.deviceInfo.screenHeight}`;
        deviceBreakdown[deviceKey] = (deviceBreakdown[deviceKey] || 0) + 1;
      });

      return {
        avgPageLoadTime,
        avgCoreWebVitals,
        totalSessions: userMetrics.length,
        deviceBreakdown
      };
    } catch (error) {
      console.error('Error getting mobile analytics:', error);
      return null;
    }
  }

  async getGlobalMobileStats(): Promise<{
    totalMobileSessions: number;
    avgMobilePageLoad: number;
    mobileConversionRate: number;
    topMobileDevices: Array<{ device: string; count: number }>;
  }> {
    try {
      const mobileMetrics = this.metrics.filter(m => 
        m.deviceInfo.screenWidth <= 768
      );

      const avgMobilePageLoad = mobileMetrics.length > 0
        ? mobileMetrics.reduce((sum, m) => sum + m.pageLoadTime, 0) / mobileMetrics.length
        : 0;

      const deviceCounts: Record<string, number> = {};
      mobileMetrics.forEach(m => {
        const deviceKey = `${m.deviceInfo.screenWidth}x${m.deviceInfo.screenHeight}`;
        deviceCounts[deviceKey] = (deviceCounts[deviceKey] || 0) + 1;
      });

      const topMobileDevices = Object.entries(deviceCounts)
        .map(([device, count]) => ({ device, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);

      return {
        totalMobileSessions: mobileMetrics.length,
        avgMobilePageLoad,
        mobileConversionRate: 0.12, // Placeholder - calculate based on actual conversion data
        topMobileDevices
      };
    } catch (error) {
      console.error('Error getting global mobile stats:', error);
      return {
        totalMobileSessions: 0,
        avgMobilePageLoad: 0,
        mobileConversionRate: 0,
        topMobileDevices: []
      };
    }
  }
}

export const mobileAnalyticsService = new MobileAnalyticsService();

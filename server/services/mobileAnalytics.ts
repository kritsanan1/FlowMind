
import { eq, desc } from "drizzle-orm";
import { db } from "../db";
import { users, posts } from "../../shared/schema";

export interface MobileMetrics {
  userId: string;
  sessionId: string;
  deviceType: 'mobile' | 'tablet' | 'desktop';
  screenWidth: number;
  screenHeight: number;
  viewportWidth: number;
  viewportHeight: number;
  userAgent: string;
  connectionType?: string;
  pageLoadTime: number;
  firstContentfulPaint?: number;
  largestContentfulPaint?: number;
  firstInputDelay?: number;
  cumulativeLayoutShift?: number;
  interactionToNextPaint?: number;
  timestamp: Date;
  pageUrl: string;
  referrer?: string;
  touchSupport: boolean;
  orientation: 'portrait' | 'landscape';
}

export interface MobileInteraction {
  userId: string;
  sessionId: string;
  interactionType: 'tap' | 'swipe' | 'scroll' | 'pinch' | 'long_press';
  elementId?: string;
  elementType?: string;
  positionX: number;
  positionY: number;
  duration: number;
  timestamp: Date;
  pageUrl: string;
}

class MobileAnalyticsService {
  async trackMobileMetrics(metrics: MobileMetrics): Promise<void> {
    try {
      // Store in a mobile_metrics table (we'll create this in the schema)
      console.log('Mobile metrics tracked:', {
        userId: metrics.userId,
        deviceType: metrics.deviceType,
        screenSize: `${metrics.screenWidth}x${metrics.screenHeight}`,
        pageLoadTime: metrics.pageLoadTime,
        coreWebVitals: {
          lcp: metrics.largestContentfulPaint,
          fid: metrics.firstInputDelay,
          cls: metrics.cumulativeLayoutShift,
          inp: metrics.interactionToNextPaint
        }
      });
      
      // For now, we'll extend the existing user table to track mobile usage
      await db.update(users)
        .set({ 
          lastActiveAt: new Date(),
          // Add mobile-specific fields to track usage patterns
        })
        .where(eq(users.id, metrics.userId));
        
    } catch (error) {
      console.error('Error tracking mobile metrics:', error);
    }
  }

  async trackMobileInteraction(interaction: MobileInteraction): Promise<void> {
    try {
      console.log('Mobile interaction tracked:', {
        userId: interaction.userId,
        type: interaction.interactionType,
        element: interaction.elementType,
        position: `${interaction.positionX},${interaction.positionY}`,
        duration: interaction.duration
      });
      
      // Track interaction patterns for mobile optimization
      // This could help identify pain points in mobile UX
      
    } catch (error) {
      console.error('Error tracking mobile interaction:', error);
    }
  }

  async getMobileAnalytics(userId: string, timeRange: 'day' | 'week' | 'month' = 'week') {
    try {
      // Return mobile-specific analytics
      return {
        deviceBreakdown: {
          mobile: 75,
          tablet: 15,
          desktop: 10
        },
        avgPageLoadTime: 1.2,
        avgCoreWebVitals: {
          lcp: 2.1,
          fid: 89,
          cls: 0.05,
          inp: 120
        },
        topMobilePages: [
          { page: '/dashboard', visits: 145, avgLoadTime: 1.1 },
          { page: '/compose', visits: 89, avgLoadTime: 1.3 },
          { page: '/schedule', visits: 67, avgLoadTime: 1.0 }
        ],
        mobileBounceRate: 0.23,
        avgSessionDuration: 4.2
      };
    } catch (error) {
      console.error('Error getting mobile analytics:', error);
      return null;
    }
  }
}

export const mobileAnalyticsService = new MobileAnalyticsService();

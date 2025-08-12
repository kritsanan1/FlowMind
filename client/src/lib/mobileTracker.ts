
interface PerformanceMetrics {
  userId?: string;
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

interface InteractionEvent {
  userId?: string;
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

class MobileTracker {
  private sessionId: string;
  private userId?: string;
  private observer?: PerformanceObserver;
  private clsScore: number = 0;
  private fidScore: number = 0;
  private lcpScore: number = 0;
  private fcpScore: number = 0;
  private inpScore: number = 0;

  constructor() {
    this.sessionId = this.generateSessionId();
    this.initializeTracking();
  }

  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  setUserId(userId: string) {
    this.userId = userId;
  }

  private initializeTracking() {
    // Track Core Web Vitals
    this.trackWebVitals();
    
    // Track user interactions
    this.trackInteractions();
    
    // Track page load performance
    this.trackPageLoad();
    
    // Track network information
    this.trackNetworkInfo();
  }

  private trackWebVitals() {
    if ('PerformanceObserver' in window) {
      // Track Cumulative Layout Shift (CLS)
      const clsObserver = new PerformanceObserver((list) => {
        let clsValue = 0;
        for (const entry of list.getEntries()) {
          if (!(entry as any).hadRecentInput) {
            clsValue += (entry as any).value;
          }
        }
        this.clsScore = Math.max(this.clsScore, clsValue);
      });

      // Track Largest Contentful Paint (LCP)
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        this.lcpScore = lastEntry.startTime;
      });

      // Track First Input Delay (FID) / Interaction to Next Paint (INP)
      const fidObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.entryType === 'first-input') {
            this.fidScore = (entry as any).processingStart - entry.startTime;
          }
          if (entry.entryType === 'event') {
            this.inpScore = Math.max(this.inpScore, (entry as any).duration || 0);
          }
        }
      });

      try {
        clsObserver.observe({ type: 'layout-shift', buffered: true });
        lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });
        fidObserver.observe({ type: 'first-input', buffered: true });
        fidObserver.observe({ type: 'event', buffered: true, durationThreshold: 16 });
      } catch (e) {
        console.warn('Performance Observer not fully supported:', e);
      }
    }

    // Track First Contentful Paint
    if ('performance' in window && 'getEntriesByType' in performance) {
      const paintEntries = performance.getEntriesByType('paint');
      const fcpEntry = paintEntries.find(entry => entry.name === 'first-contentful-paint');
      if (fcpEntry) {
        this.fcpScore = fcpEntry.startTime;
      }
    }
  }

  private trackInteractions() {
    let touchStartTime = 0;
    let touchStartPos = { x: 0, y: 0 };

    // Track touch interactions
    document.addEventListener('touchstart', (e) => {
      touchStartTime = Date.now();
      touchStartPos = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY
      };
    }, { passive: true });

    document.addEventListener('touchend', (e) => {
      const duration = Date.now() - touchStartTime;
      const target = e.target as HTMLElement;
      
      this.recordInteraction({
        interactionType: duration > 500 ? 'long_press' : 'tap',
        elementId: target.id || undefined,
        elementType: target.tagName.toLowerCase(),
        positionX: touchStartPos.x,
        positionY: touchStartPos.y,
        duration
      });
    }, { passive: true });

    // Track scroll interactions
    let scrollTimeout: number;
    document.addEventListener('scroll', () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = window.setTimeout(() => {
        this.recordInteraction({
          interactionType: 'scroll',
          positionX: window.scrollX,
          positionY: window.scrollY,
          duration: 0
        });
      }, 150);
    }, { passive: true });
  }

  private trackPageLoad() {
    window.addEventListener('load', () => {
      setTimeout(() => {
        this.sendMetrics();
      }, 0);
    });

    // Also track on page visibility change
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        this.sendMetrics();
      }
    });
  }

  private trackNetworkInfo() {
    // Track network connection if available
    if ('connection' in navigator) {
      const connection = (navigator as any).connection;
      console.log('Network Info:', {
        effectiveType: connection.effectiveType,
        downlink: connection.downlink,
        rtt: connection.rtt
      });
    }
  }

  private getDeviceInfo() {
    const width = window.screen.width;
    const height = window.screen.height;
    
    let deviceType: 'mobile' | 'tablet' | 'desktop' = 'desktop';
    if (width <= 768) deviceType = 'mobile';
    else if (width <= 1024) deviceType = 'tablet';

    return {
      deviceType,
      screenWidth: width,
      screenHeight: height,
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
      userAgent: navigator.userAgent,
      touchSupport: 'ontouchstart' in window,
      orientation: width > height ? 'landscape' as const : 'portrait' as const
    };
  }

  private recordInteraction(interaction: Partial<InteractionEvent>) {
    const interactionData: InteractionEvent = {
      userId: this.userId,
      sessionId: this.sessionId,
      interactionType: interaction.interactionType!,
      elementId: interaction.elementId,
      elementType: interaction.elementType,
      positionX: interaction.positionX || 0,
      positionY: interaction.positionY || 0,
      duration: interaction.duration || 0,
      timestamp: new Date(),
      pageUrl: window.location.href
    };

    // Send interaction data to backend
    fetch('/api/mobile/interaction', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(interactionData)
    }).catch(console.error);
  }

  private sendMetrics() {
    const deviceInfo = this.getDeviceInfo();
    const connectionInfo = (navigator as any).connection;
    
    const metrics: PerformanceMetrics = {
      userId: this.userId,
      sessionId: this.sessionId,
      ...deviceInfo,
      connectionType: connectionInfo?.effectiveType,
      pageLoadTime: performance.now(),
      firstContentfulPaint: this.fcpScore,
      largestContentfulPaint: this.lcpScore,
      firstInputDelay: this.fidScore,
      cumulativeLayoutShift: this.clsScore,
      interactionToNextPaint: this.inpScore,
      timestamp: new Date(),
      pageUrl: window.location.href,
      referrer: document.referrer || undefined
    };

    // Send metrics to backend
    fetch('/api/mobile/metrics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(metrics)
    }).catch(console.error);
  }

  // Public method to manually track page transitions in SPA
  trackPageView(url?: string) {
    setTimeout(() => {
      this.sendMetrics();
    }, 100);
  }
}

// Create singleton instance
export const mobileTracker = new MobileTracker();

// Auto-initialize tracking
if (typeof window !== 'undefined') {
  mobileTracker.trackPageView();
}

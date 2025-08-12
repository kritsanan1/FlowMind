
interface CoreWebVitals {
  lcp: number;
  cls: number;
  fid: number;
}

interface MobileMetrics {
  pageLoadTime: number;
  coreWebVitals: CoreWebVitals;
  deviceInfo: {
    userAgent: string;
    screenWidth: number;
    screenHeight: number;
    connectionType?: string;
  };
}

class MobileTracker {
  private startTime: number = performance.now();
  private coreWebVitals: Partial<CoreWebVitals> = {};
  private userId: string | null = null;

  constructor() {
    this.initializeTracking();
  }

  public setUserId(userId: string) {
    this.userId = userId;
  }

  private initializeTracking() {
    // Track Largest Contentful Paint (LCP)
    const lcpObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1] as any;
      this.coreWebVitals.lcp = lastEntry.renderTime || lastEntry.loadTime;
    });

    try {
      lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });
    } catch (e) {
      console.warn('LCP observer not supported');
    }

    // Track Cumulative Layout Shift (CLS)
    let clsValue = 0;
    const clsObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as any[]) {
        if (!entry.hadRecentInput) {
          clsValue += entry.value;
        }
      }
      this.coreWebVitals.cls = clsValue;
    });

    try {
      clsObserver.observe({ type: 'layout-shift', buffered: true });
    } catch (e) {
      console.warn('CLS observer not supported');
    }

    // Track First Input Delay (FID)
    const fidObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as any[]) {
        this.coreWebVitals.fid = entry.processingStart - entry.startTime;
      }
    });

    try {
      fidObserver.observe({ type: 'first-input', buffered: true });
    } catch (e) {
      console.warn('FID observer not supported');
    }

    // Track page load completion
    window.addEventListener('load', () => {
      this.trackPageLoad();
    });
  }

  private async trackPageLoad() {
    const pageLoadTime = (performance.now() - this.startTime) / 1000; // Convert to seconds

    const metrics: MobileMetrics = {
      pageLoadTime,
      coreWebVitals: {
        lcp: (this.coreWebVitals.lcp || 0) / 1000, // Convert to seconds
        cls: this.coreWebVitals.cls || 0,
        fid: (this.coreWebVitals.fid || 0) / 1000, // Convert to seconds
      },
      deviceInfo: {
        userAgent: navigator.userAgent,
        screenWidth: window.screen.width,
        screenHeight: window.screen.height,
        connectionType: (navigator as any).connection?.effectiveType || 'unknown',
      },
    };

    // Send metrics to server
    try {
      await fetch('/api/mobile-analytics', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...metrics,
          userId: this.userId,
        }),
      });
    } catch (error) {
      console.error('Failed to send mobile analytics:', error);
    }
  }

  public getCurrentMetrics(): Partial<MobileMetrics> {
    return {
      pageLoadTime: (performance.now() - this.startTime) / 1000,
      coreWebVitals: {
        lcp: (this.coreWebVitals.lcp || 0) / 1000,
        cls: this.coreWebVitals.cls || 0,
        fid: (this.coreWebVitals.fid || 0) / 1000,
      },
      deviceInfo: {
        userAgent: navigator.userAgent,
        screenWidth: window.screen.width,
        screenHeight: window.screen.height,
        connectionType: (navigator as any).connection?.effectiveType || 'unknown',
      },
    };
  }
}

// Initialize tracker when module loads
let mobileTracker: MobileTracker | null = null;

if (typeof window !== 'undefined') {
  mobileTracker = new MobileTracker();
}

export { MobileTracker, mobileTracker };
export default mobileTracker;

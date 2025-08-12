
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';

export interface LighthouseConfig {
  url: string;
  mobile: boolean;
  categories: string[];
}

export interface LighthouseResults {
  url: string;
  timestamp: Date;
  scores: {
    performance: number;
    accessibility: number;
    bestPractices: number;
    seo: number;
    pwa?: number;
  };
  metrics: {
    firstContentfulPaint: number;
    largestContentfulPaint: number;
    firstInputDelay: number;
    cumulativeLayoutShift: number;
    speedIndex: number;
    totalBlockingTime: number;
  };
  opportunities: Array<{
    id: string;
    title: string;
    description: string;
    score: number;
    savings: number;
  }>;
  diagnostics: Array<{
    id: string;
    title: string;
    description: string;
    score: number;
  }>;
}

class LighthouseService {
  private async runLighthouse(url: string, options = {}) {
    const chrome = await chromeLauncher.launch({ chromeFlags: ['--headless'] });
    
    const opts = {
      logLevel: 'info',
      output: 'json',
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
      port: chrome.port,
      ...options
    };

    try {
      const runnerResult = await lighthouse(url, opts);
      await chrome.kill();
      return runnerResult;
    } catch (error) {
      await chrome.kill();
      throw error;
    }
  }

  async auditMobile(url: string): Promise<LighthouseResults | null> {
    try {
      const mobileConfig = {
        extends: 'lighthouse:default',
        settings: {
          formFactor: 'mobile',
          throttling: {
            rttMs: 150,
            throughputKbps: 1.6 * 1024,
            cpuSlowdownMultiplier: 4,
            requestLatencyMs: 150 * 3.75,
            downloadThroughputKbps: 1.6 * 1024 * 0.9,
            uploadThroughputKbps: 750 * 0.9,
          },
          screenEmulation: {
            mobile: true,
            width: 375,
            height: 667,
            deviceScaleFactor: 2,
          },
          emulatedUserAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_7_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.1.2 Mobile/15E148 Safari/604.1'
        }
      };

      const result = await this.runLighthouse(url, { configContext: mobileConfig });
      
      if (!result) return null;

      const { lhr } = result;
      
      return {
        url,
        timestamp: new Date(),
        scores: {
          performance: Math.round((lhr.categories.performance?.score || 0) * 100),
          accessibility: Math.round((lhr.categories.accessibility?.score || 0) * 100),
          bestPractices: Math.round((lhr.categories['best-practices']?.score || 0) * 100),
          seo: Math.round((lhr.categories.seo?.score || 0) * 100),
        },
        metrics: {
          firstContentfulPaint: lhr.audits['first-contentful-paint']?.numericValue || 0,
          largestContentfulPaint: lhr.audits['largest-contentful-paint']?.numericValue || 0,
          firstInputDelay: lhr.audits['first-input-delay']?.numericValue || 0,
          cumulativeLayoutShift: lhr.audits['cumulative-layout-shift']?.numericValue || 0,
          speedIndex: lhr.audits['speed-index']?.numericValue || 0,
          totalBlockingTime: lhr.audits['total-blocking-time']?.numericValue || 0,
        },
        opportunities: Object.values(lhr.audits)
          .filter((audit: any) => audit.details?.type === 'opportunity')
          .map((audit: any) => ({
            id: audit.id,
            title: audit.title,
            description: audit.description,
            score: audit.score || 0,
            savings: audit.details?.overallSavingsMs || 0,
          })),
        diagnostics: Object.values(lhr.audits)
          .filter((audit: any) => audit.details?.type === 'diagnostic')
          .map((audit: any) => ({
            id: audit.id,
            title: audit.title,
            description: audit.description,
            score: audit.score || 0,
          })),
      };
    } catch (error) {
      console.error('Lighthouse mobile audit failed:', error);
      return null;
    }
  }

  async auditDesktop(url: string): Promise<LighthouseResults | null> {
    try {
      const desktopConfig = {
        extends: 'lighthouse:default',
        settings: {
          formFactor: 'desktop',
          throttling: {
            rttMs: 40,
            throughputKbps: 10 * 1024,
            cpuSlowdownMultiplier: 1,
            requestLatencyMs: 0,
            downloadThroughputKbps: 0,
            uploadThroughputKbps: 0,
          },
          screenEmulation: {
            mobile: false,
            width: 1350,
            height: 940,
            deviceScaleFactor: 1,
          },
        }
      };

      const result = await this.runLighthouse(url, { configContext: desktopConfig });
      
      if (!result) return null;

      const { lhr } = result;
      
      return {
        url,
        timestamp: new Date(),
        scores: {
          performance: Math.round((lhr.categories.performance?.score || 0) * 100),
          accessibility: Math.round((lhr.categories.accessibility?.score || 0) * 100),
          bestPractices: Math.round((lhr.categories['best-practices']?.score || 0) * 100),
          seo: Math.round((lhr.categories.seo?.score || 0) * 100),
        },
        metrics: {
          firstContentfulPaint: lhr.audits['first-contentful-paint']?.numericValue || 0,
          largestContentfulPaint: lhr.audits['largest-contentful-paint']?.numericValue || 0,
          firstInputDelay: lhr.audits['first-input-delay']?.numericValue || 0,
          cumulativeLayoutShift: lhr.audits['cumulative-layout-shift']?.numericValue || 0,
          speedIndex: lhr.audits['speed-index']?.numericValue || 0,
          totalBlockingTime: lhr.audits['total-blocking-time']?.numericValue || 0,
        },
        opportunities: [],
        diagnostics: [],
      };
    } catch (error) {
      console.error('Lighthouse desktop audit failed:', error);
      return null;
    }
  }

  async scheduledAudit(url: string): Promise<{ mobile: LighthouseResults | null; desktop: LighthouseResults | null }> {
    console.log(`Running scheduled Lighthouse audit for: ${url}`);
    
    const [mobileResults, desktopResults] = await Promise.all([
      this.auditMobile(url),
      this.auditDesktop(url)
    ]);

    return {
      mobile: mobileResults,
      desktop: desktopResults
    };
  }
}

export const lighthouseService = new LighthouseService();

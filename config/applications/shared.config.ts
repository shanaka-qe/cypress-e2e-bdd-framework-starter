/**
 * Shared Configuration
 * Common settings used across all applications
 */

export interface SharedConfig {
  browser: {
    headless: boolean;
    slowMo: number;
  };
  parallel: {
    workers: number;
    fullyParallel: boolean;
  };
  screenshots: {
    mode: 'on' | 'off' | 'only-on-failure';
    fullPage: boolean;
  };
  video: {
    mode: boolean;
    compression: number;
  };
  retries: {
    runMode: number;
    openMode: number;
  };
}

export const sharedConfig: SharedConfig = {
  browser: {
    headless: process.env.CYPRESS_HEADLESS === 'true' || process.env.CI === 'true',
    slowMo: parseInt(process.env.CYPRESS_SLOW_MO || '0'),
  },
  parallel: {
    workers: parseInt(process.env.CYPRESS_WORKERS || '4'),
    fullyParallel: true,
  },
  screenshots: {
    mode: (process.env.CYPRESS_SCREENSHOT_ON_RUN_FAILURE === 'true'
      ? 'only-on-failure'
      : 'off') as 'on' | 'off' | 'only-on-failure',
    fullPage: true,
  },
  video: {
    mode: process.env.CYPRESS_VIDEO === 'true',
    compression: 32,
  },
  retries: {
    runMode: parseInt(process.env.CYPRESS_RETRIES || '2'),
    openMode: 0,
  },
};


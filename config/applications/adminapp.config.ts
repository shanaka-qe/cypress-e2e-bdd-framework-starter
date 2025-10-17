/**
 * AdminApp Configuration
 * Application-specific settings for the admin application
 */

export interface AdminappConfig {
  baseUrl: string;
  timeout: number;
  retries: number;
  security: {
    twoFactorEnabled: boolean;
    sessionTimeout: number;
    ipWhitelist: string[];
  };
  features: {
    userManagement: boolean;
    systemMonitoring: boolean;
    logManagement: boolean;
  };
  ui: {
    defaultViewport: { width: number; height: number };
    theme: 'light' | 'dark' | 'auto';
  };
}

export const adminappConfig: AdminappConfig = {
  baseUrl: process.env.ADMIN_BASE_URL || 'http://localhost:3021',
  timeout: 30000,
  retries: 2,
  security: {
    twoFactorEnabled: process.env.ADMIN_2FA_REQUIRED === 'true',
    sessionTimeout: parseInt(process.env.ADMIN_SESSION_TIMEOUT || '3600'),
    ipWhitelist: process.env.ADMIN_IP_WHITELIST?.split(',') || ['127.0.0.1'],
  },
  features: {
    userManagement: true,
    systemMonitoring: true,
    logManagement: true,
  },
  ui: {
    defaultViewport: { width: 1440, height: 900 },
    theme: 'auto',
  },
};


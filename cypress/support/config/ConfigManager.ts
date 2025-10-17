/**
 * Configuration Manager
 * Centralized configuration management for multi-application testing
 */

import { webappConfig } from '../../../config/applications/webapp.config';
import { adminappConfig } from '../../../config/applications/adminapp.config';
import { mcpServerConfig } from '../../../config/applications/mcp-server.config';
import { devConfig } from '../../../config/environments/dev.config';
import { stagingConfig } from '../../../config/environments/staging.config';
import { prodConfig } from '../../../config/environments/prod.config';

export type ApplicationType = 'webapp' | 'adminapp' | 'mcpServer';
export type EnvironmentType = 'development' | 'staging' | 'production';

export class ConfigManager {
  private static instance: ConfigManager;
  private currentEnvironment: EnvironmentType;
  private currentApplication: ApplicationType;

  private constructor() {
    // Determine environment from NODE_ENV
    const env = process.env.NODE_ENV || 'development';
    this.currentEnvironment = this.normalizeEnvironment(env);
    
    // Default application is webapp
    this.currentApplication = 'webapp';
  }

  /**
   * Get singleton instance of ConfigManager
   */
  public static getInstance(): ConfigManager {
    if (!ConfigManager.instance) {
      ConfigManager.instance = new ConfigManager();
    }
    return ConfigManager.instance;
  }

  /**
   * Normalize environment string to EnvironmentType
   */
  private normalizeEnvironment(env: string): EnvironmentType {
    switch (env.toLowerCase()) {
      case 'staging':
        return 'staging';
      case 'production':
      case 'prod':
        return 'production';
      default:
        return 'development';
    }
  }

  /**
   * Get current environment
   */
  public getEnvironment(): EnvironmentType {
    return this.currentEnvironment;
  }

  /**
   * Get current application
   */
  public getCurrentApplication(): ApplicationType {
    return this.currentApplication;
  }

  /**
   * Set current application
   */
  public setCurrentApplication(app: ApplicationType): void {
    this.currentApplication = app;
  }

  /**
   * Get environment configuration
   */
  public getEnvironmentConfig() {
    switch (this.currentEnvironment) {
      case 'staging':
        return stagingConfig;
      case 'production':
        return prodConfig;
      default:
        return devConfig;
    }
  }

  /**
   * Get application configuration
   */
  public getApplicationConfig(app?: ApplicationType) {
    const application = app || this.currentApplication;
    switch (application) {
      case 'adminapp':
        return adminappConfig;
      case 'mcpServer':
        return mcpServerConfig;
      default:
        return webappConfig;
    }
  }

  /**
   * Get base URL for current application
   */
  public getCurrentBaseUrl(): string {
    const envConfig = this.getEnvironmentConfig();
    switch (this.currentApplication) {
      case 'adminapp':
        return envConfig.adminapp.baseUrl;
      case 'mcpServer':
        return envConfig.mcpServer.baseUrl;
      default:
        return envConfig.webapp.baseUrl;
    }
  }

  /**
   * Get base URL for specific application
   */
  public getBaseUrl(app: ApplicationType): string {
    const envConfig = this.getEnvironmentConfig();
    switch (app) {
      case 'adminapp':
        return envConfig.adminapp.baseUrl;
      case 'mcpServer':
        return envConfig.mcpServer.baseUrl;
      default:
        return envConfig.webapp.baseUrl;
    }
  }

  /**
   * Get timeout for current application
   */
  public getTimeout(app?: ApplicationType): number {
    const envConfig = this.getEnvironmentConfig();
    const application = app || this.currentApplication;
    switch (application) {
      case 'adminapp':
        return envConfig.adminapp.timeout;
      case 'mcpServer':
        return envConfig.mcpServer.timeout;
      default:
        return envConfig.webapp.timeout;
    }
  }

  /**
   * Check if debug mode is enabled
   */
  public isDebugMode(): boolean {
    const envConfig = this.getEnvironmentConfig();
    return envConfig.debug;
  }

  /**
   * Get number of parallel workers
   */
  public getWorkers(): number {
    const envConfig = this.getEnvironmentConfig();
    return envConfig.parallel.workers;
  }

  /**
   * Get retry count
   */
  public getRetries(): number {
    const envConfig = this.getEnvironmentConfig();
    return envConfig.retries;
  }
}


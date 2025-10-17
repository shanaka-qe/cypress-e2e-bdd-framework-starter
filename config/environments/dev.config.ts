/**
 * Development Environment Configuration
 */

export const devConfig = {
  environment: 'development',
  debug: true,
  webapp: {
    baseUrl: process.env.WEBAPP_BASE_URL || 'http://localhost:3001',
    timeout: 60000, // Longer timeouts for dev
  },
  adminapp: {
    baseUrl: process.env.ADMIN_BASE_URL || 'http://localhost:3021',
    timeout: 60000,
  },
  mcpServer: {
    baseUrl: process.env.MCP_BASE_URL || 'http://localhost:3010',
    timeout: 30000,
  },
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    cleanupAfterTests: false, // Keep data for debugging
  },
  logging: {
    level: 'debug',
    console: true,
    file: false,
  },
  retries: 0, // No retries in dev for faster feedback
  parallel: {
    workers: 1, // Sequential execution for easier debugging
  },
};


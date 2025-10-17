/**
 * Production Environment Configuration
 */

export const prodConfig = {
  environment: 'production',
  debug: false,
  webapp: {
    baseUrl: process.env.PROD_WEBAPP_BASE_URL || 'https://example.com',
    timeout: 30000,
  },
  adminapp: {
    baseUrl: process.env.PROD_ADMIN_BASE_URL || 'https://admin.example.com',
    timeout: 30000,
  },
  mcpServer: {
    baseUrl: process.env.PROD_MCP_BASE_URL || 'https://mcp.example.com',
    timeout: 30000,
  },
  database: {
    host: process.env.PROD_DB_HOST || 'prod-db.example.com',
    port: parseInt(process.env.DB_PORT || '5432'),
    cleanupAfterTests: true,
  },
  logging: {
    level: 'warn',
    console: false,
    file: true,
  },
  retries: 3,
  parallel: {
    workers: 8,
  },
};


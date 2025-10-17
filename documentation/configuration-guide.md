# Configuration Guide

## Table of Contents
- [Environment Configuration](#environment-configuration)
- [Application Configuration](#application-configuration)
- [Cypress Configuration](#cypress-configuration)
- [Environment Variables](#environment-variables)

## Environment Configuration

The framework supports three environments: Development, Staging, and Production.

### Switching Environments

Set the `NODE_ENV` environment variable:

```bash
# Development (default)
NODE_ENV=development pnpm test

# Staging
NODE_ENV=staging pnpm staging:test

# Production
NODE_ENV=production pnpm test
```

### Environment Config Files

Located in `config/environments/`:

- `dev.config.ts` - Development settings
- `staging.config.ts` - Staging settings
- `prod.config.ts` - Production settings

## Application Configuration

### Multi-Application Support

The framework supports testing multiple applications:

1. **WebApp** - Main web application
2. **AdminApp** - Administration interface
3. **MCP Server** - API server

### Application Config Files

Located in `config/applications/`:

- `webapp.config.ts` - WebApp settings
- `adminapp.config.ts` - AdminApp settings
- `mcp-server.config.ts` - MCP Server settings
- `shared.config.ts` - Shared settings

### Example: WebApp Configuration

```typescript
export const webappConfig: WebappConfig = {
  baseUrl: process.env.WEBAPP_BASE_URL || 'http://localhost:3001',
  timeout: 30000,
  retries: 2,
  features: {
    documentManagement: true,
    featureGeneration: true,
    globalChat: true,
  },
  ui: {
    defaultViewport: { width: 1280, height: 720 },
    theme: 'auto',
  },
};
```

## Cypress Configuration

### Main Configuration

Located in `cypress.config.ts`:

```typescript
export default defineConfig({
  e2e: {
    baseUrl: envConfig.webapp.baseUrl,
    specPattern: [
      'cypress/e2e/**/*.cy.ts',
      'cypress/features/**/*.feature',
    ],
    // ... other settings
  },
});
```

### Key Settings

| Setting | Description | Default |
|---------|-------------|---------|
| `baseUrl` | Application base URL | From environment config |
| `viewportWidth` | Browser width | 1280 |
| `viewportHeight` | Browser height | 720 |
| `defaultCommandTimeout` | Command timeout | 10000ms |
| `pageLoadTimeout` | Page load timeout | 60000ms |
| `video` | Record videos | false |
| `screenshotOnRunFailure` | Screenshots on failure | true |

### Retries Configuration

```typescript
retries: {
  runMode: 2,  // Retry failed tests twice in CI
  openMode: 0, // No retries in interactive mode
}
```

## Environment Variables

### Creating Your .env File

```bash
# Copy the example file
cp env.example .env

# Edit with your settings
nano .env
```

### Required Variables

```bash
# WebApp
WEBAPP_BASE_URL=http://localhost:3001

# AdminApp
ADMIN_BASE_URL=http://localhost:3021

# MCP Server
MCP_BASE_URL=http://localhost:3010
```

### Optional Variables

```bash
# Test credentials
WEBAPP_DEFAULT_EMAIL=test@example.com
WEBAPP_DEFAULT_PASSWORD=TestPass123!

# Cypress settings
CYPRESS_HEADLESS=true
CYPRESS_BROWSER=chrome
CYPRESS_WORKERS=4
CYPRESS_RETRIES=1
```

### CI/CD Variables

For CI/CD pipelines, set these in your pipeline secrets:

- `WEBAPP_BASE_URL`
- `ADMIN_BASE_URL`
- `MCP_BASE_URL`
- `WEBAPP_DEFAULT_EMAIL`
- `WEBAPP_DEFAULT_PASSWORD`

## ConfigManager Usage

The framework includes a ConfigManager for dynamic configuration:

```typescript
import { ConfigManager } from './cypress/support/config/ConfigManager';

const configManager = ConfigManager.getInstance();

// Get current environment
const env = configManager.getEnvironment();

// Get base URL for an application
const webappUrl = configManager.getBaseUrl('webapp');

// Get timeout setting
const timeout = configManager.getTimeout('webapp');
```

## Best Practices

1. **Never commit .env files** - Use `.env.example` as a template
2. **Use environment-specific configs** - Don't hardcode URLs in tests
3. **Centralize configuration** - Use ConfigManager for dynamic settings
4. **Document custom variables** - Update `.env.example` when adding new variables
5. **Use TypeScript types** - Leverage type safety for configuration objects

## Troubleshooting

### Issue: Tests connecting to wrong environment

**Solution**: Check your `NODE_ENV` variable:
```bash
echo $NODE_ENV
NODE_ENV=test pnpm test
```

### Issue: Configuration not loading

**Solution**: Verify `.env` file exists and has correct variables:
```bash
cat .env
```

### Issue: Application-specific config not working

**Solution**: Ensure you're using the correct ConfigManager methods:
```typescript
configManager.setCurrentApplication('webapp');
const baseUrl = configManager.getCurrentBaseUrl();
```


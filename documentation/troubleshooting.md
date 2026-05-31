# Troubleshooting Guide

## Common Issues and Solutions

### Installation Issues

#### pnpm install fails

**Problem**: Dependencies fail to install

**Solutions**:
```bash
# Clear pnpm cache
pnpm store prune

# Remove node_modules and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install

# Use specific Node version
nvm use 18
pnpm install
```

#### Cypress binary not installed

**Problem**: "Cypress binary missing"

**Solution**:
```bash
# Verify Cypress
pnpm cypress verify

# Force reinstall
pnpm cypress install --force
```

### Test Execution Issues

#### Tests timeout

**Problem**: Tests fail with timeout errors

**Solutions**:
```typescript
// 1. Increase timeouts in cypress.config.ts
defaultCommandTimeout: 20000,
pageLoadTimeout: 120000,

// 2. Add explicit waits
cy.waitForElement('[data-testid="element"]', 15000);

// 3. Wait for network
cy.intercept('GET', '/api/data').as('getData');
cy.wait('@getData');
```

#### Element not found

**Problem**: "Element not found" or "Element is not visible"

**Solutions**:
```typescript
// 1. Add wait before interaction
cy.waitForPageLoad();
cy.get('[data-testid="button"]').click();

// 2. Use better selectors
cy.get('[data-testid="submit"]')  // ✅ Stable
cy.get('.btn-123')                 // ❌ Fragile

// 3. Wait for element
cy.get('[data-testid="element"]', { timeout: 10000 })
  .should('be.visible')
  .click();
```

#### Application not accessible

**Problem**: Tests fail to connect to application

**Solutions**:
```bash
# 1. Verify application is running
curl http://localhost:3001

# 2. Check .env file
cat .env | grep WEBAPP_BASE_URL

# 3. Check firewall/network
ping localhost

# 4. Verify correct environment
echo $NODE_ENV
```

### BDD/Cucumber Issues

#### Step definition not found

**Problem**: "Step implementation missing"

**Solutions**:
```bash
# 1. Check step definition exists
ls cypress/features/steps/

# 2. Verify exact text match
# Feature file:
When I click the "Submit" button
# Step definition:
When('I click the {string} button', ...)

# 3. Check cucumber configuration
cat package.json | grep cucumber-preprocessor
```

#### Feature file not running

**Problem**: Feature file not executing

**Solutions**:
```typescript
// 1. Check specPattern in cypress.config.ts
specPattern: [
  'cypress/e2e/**/*.cy.ts',
  'cypress/features/**/*.feature',  // ✅ Include .feature
]

// 2. Verify file extension
ls cypress/features/**/*.feature

// 3. Check if file is gitignored
git check-ignore cypress/features/your-file.feature
```

### Configuration Issues

#### Environment variables not loaded

**Problem**: Tests use wrong URLs or settings

**Solutions**:
```bash
# 1. Verify .env file exists
ls -la .env

# 2. Check file content
cat .env

# 3. Ensure dotenv is configured
# In cypress.config.ts:
import * as dotenv from 'dotenv';
dotenv.config();

# 4. Verify environment
NODE_ENV=test pnpm test
```

#### Wrong configuration loaded

**Problem**: Tests run with wrong environment config

**Solutions**:
```bash
# 1. Check NODE_ENV
echo $NODE_ENV

# 2. Set explicitly
NODE_ENV=staging pnpm test

# 3. Verify config loading
# Check cypress.config.ts getEnvironmentConfig()
```

### CI/CD Issues

#### GitHub Actions failing

**Problem**: Tests pass locally but fail in CI

**Solutions**:
```yaml
# 1. Check environment variables are set
# GitHub → Settings → Secrets

# 2. Review workflow logs
# Actions tab → Failed workflow → View logs

# 3. Add debug output
- name: Debug
  run: |
    echo "NODE_ENV: $NODE_ENV"
    echo "Base URL: $WEBAPP_BASE_URL"
```

#### CircleCI pipeline errors

**Problem**: CircleCI build fails

**Solutions**:
```bash
# 1. Validate config locally
circleci config validate

# 2. Check environment variables
# CircleCI → Project Settings → Environment Variables

# 3. Review build logs
# CircleCI → Failed build → View logs
```

#### Jenkins pipeline fails

**Problem**: Jenkins build unsuccessful

**Solutions**:
```groovy
# 1. Check Jenkinsfile syntax
# Jenkins → Pipeline Syntax

# 2. Verify Docker agent
agent {
    docker {
        image 'cypress/browsers:node18.12.0-chrome107'
    }
}

# 3. Add debug output
sh 'echo $PATH'
sh 'which pnpm'
```

### Reporting Issues

#### Allure report not generating

**Problem**: Allure report is empty or not generated

**Solutions**:
```bash
# 1. Check allure-results exists
ls -la allure-results/

# 2. Verify @shelex/cypress-allure-plugin is imported
# In cypress/support/e2e.ts:
import '@shelex/cypress-allure-plugin';

# 3. Regenerate report
pnpm allure:clean
pnpm test:smoke
pnpm allure:generate
```

#### Screenshots/videos not saved

**Problem**: Test artifacts not generated

**Solutions**:
```typescript
// cypress.config.ts
screenshotOnRunFailure: true,
video: true,
trashAssetsBeforeRuns: true,

// Check output directories
ls cypress/screenshots/
ls cypress/videos/
```

### Performance Issues

#### Tests running slowly

**Problem**: Test execution is slow

**Solutions**:
```bash
# 1. Disable video recording
CYPRESS_VIDEO=false pnpm test

# 2. Run specific tests only
pnpm test:smoke

# 3. Use parallel execution
CYPRESS_WORKERS=4 pnpm test

# 4. Stub unnecessary API calls
cy.intercept('GET', '/api/analytics', { statusCode: 200 });
```

#### High memory usage

**Problem**: Cypress consumes too much memory

**Solutions**:
```bash
# 1. Limit parallel workers
CYPRESS_WORKERS=2 pnpm test

# 2. Clear cache
pnpm cypress cache clear

# 3. Disable video
CYPRESS_VIDEO=false pnpm test
```

### Type Errors

#### TypeScript compilation errors

**Problem**: Type errors in test files

**Solutions**:
```bash
# 1. Run type check
pnpm type-check

# 2. Check tsconfig.json
cat tsconfig.json

# 3. Add missing types
pnpm add -D @types/node

# 4. Update type declarations
// cypress/support/commands.ts
declare global {
  namespace Cypress {
    interface Chainable {
      customCommand(): Chainable<void>;
    }
  }
}
```

### Linting Errors

#### ESLint errors

**Problem**: Linting fails

**Solutions**:
```bash
# 1. Auto-fix issues
pnpm lint:fix

# 2. Check specific files
pnpm eslint cypress/e2e/your-file.cy.ts

# 3. Temporarily disable rule
/* eslint-disable cypress/no-unnecessary-waiting */
cy.wait(1000);
/* eslint-enable cypress/no-unnecessary-waiting */
```

## Debug Checklist

When encountering issues:

```markdown
□ Check application is running
□ Verify .env file exists and is correct
□ Confirm NODE_ENV is set properly
□ Review Cypress console output
□ Check browser console (in headed mode)
□ Verify network requests in DevTools
□ Review screenshots/videos
□ Check CI/CD logs
□ Validate configuration files
□ Ensure dependencies are installed
```

## Getting Help

### Resources

1. **Framework Documentation**: `/documentation/*`
2. **Cypress Docs**: https://docs.cypress.io
3. **Stack Overflow**: Tag `cypress`
4. **GitHub Issues**: Project repository

### Reporting Issues

When reporting issues, include:

```markdown
## Environment
- OS: macOS/Linux/Windows
- Node version: `node --version`
- pnpm version: `pnpm --version`
- Cypress version: `pnpm cypress version`

## Problem
Brief description of the issue

## Steps to Reproduce
1. Step 1
2. Step 2
3. Step 3

## Expected Behavior
What should happen

## Actual Behavior
What actually happens

## Logs/Screenshots
Attach relevant logs or screenshots

## Additional Context
Any other relevant information
```

## Quick Fixes

### Reset Everything

```bash
# Nuclear option - fresh start
rm -rf node_modules pnpm-lock.yaml
rm -rf cypress/screenshots cypress/videos
rm -rf allure-results allure-report
pnpm install
pnpm cypress install
pnpm test:smoke
```

### Clear All Caches

```bash
# Clear pnpm cache
pnpm store prune

# Clear Cypress cache
pnpm cypress cache clear

# Clear Cypress binary
rm -rf ~/Library/Caches/Cypress  # macOS
rm -rf ~/.cache/Cypress          # Linux
```

### Verify Setup

```bash
# Run verification script
node --version     # Should be 18+
pnpm --version     # Should be 8+
pnpm cypress verify
pnpm lint
pnpm type-check
pnpm test:smoke
```


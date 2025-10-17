# Test Execution Guide

## Quick Start

```bash
# Run all smoke tests
pnpm test:smoke

# Run all tests
pnpm test:all

# Open Cypress Test Runner
pnpm cy:open
```

## Running Tests

### By Test Type

```bash
# Smoke tests (critical path)
pnpm test:smoke

# Regression tests (comprehensive)
pnpm test:regression

# All tests
pnpm test:all
```

### By Application

```bash
# WebApp tests
pnpm test:webapp:ui
pnpm test:webapp:api

# AdminApp tests
pnpm test:adminapp:ui
pnpm test:adminapp:api

# Cross-application tests
pnpm test:cross-app
```

### By Browser

```bash
# Chrome (default)
pnpm test:chrome

# Firefox
pnpm test:firefox

# Edge
pnpm test:edge

# Headed mode (see browser)
pnpm test:headed
```

### BDD Tests

```bash
# Run all BDD features
pnpm test:bdd

# Run WebApp BDD features
pnpm test:bdd:webapp

# Run AdminApp BDD features
pnpm test:bdd:adminapp

# Open BDD features in Test Runner
pnpm cy:open:bdd
```

## Interactive Mode

### Opening Test Runner

```bash
# Open Cypress Test Runner
pnpm cy:open

# Open with BDD features
pnpm cy:open:bdd
```

### Benefits of Interactive Mode

- Visual debugging
- Time travel through test steps
- Real-time reloading
- Easy test development

## Test Filtering

### By Tags (BDD)

```bash
# Run tests with specific tag
NODE_ENV=test cypress run --env tags=@smoke
NODE_ENV=test cypress run --env tags=@regression

# Multiple tags
NODE_ENV=test cypress run --env tags="@smoke and @webapp"
```

### By Spec Pattern

```bash
# Run specific spec file
pnpm cypress run --spec "cypress/e2e/webapp/ui/smoke.cy.ts"

# Run all specs in directory
pnpm cypress run --spec "cypress/e2e/webapp/**/*.cy.ts"

# Run multiple spec files
pnpm cypress run --spec "cypress/e2e/webapp/ui/*.cy.ts,cypress/e2e/adminapp/ui/*.cy.ts"
```

## Debugging Tests

### Debug Mode

```bash
# Run with debug output
DEBUG=cypress:* pnpm test

# Headed mode with slow motion
CYPRESS_SLOW_MO=500 pnpm test:headed
```

### Using Cypress Commands

```typescript
// Add debugger statement
cy.debug();

// Pause execution
cy.pause();

// Log to console
cy.log('Custom debug message');

// Take screenshot
cy.screenshot('debug-screenshot');
```

### Browser DevTools

1. Open test in headed mode
2. Add `cy.debug()` before the line you want to inspect
3. Use browser DevTools to inspect elements and network

## Test Reports

### Viewing Reports

```bash
# Open Cypress HTML report
pnpm report:open

# Generate Allure report
pnpm allure:generate

# Open Allure report
pnpm allure:open

# Serve Allure report (with live reload)
pnpm allure:serve
```

### Report Locations

- **Cypress Reports**: `reports/cypress/`
- **Allure Results**: `allure-results/`
- **Allure Report**: `allure-report/`
- **Screenshots**: `cypress/screenshots/`
- **Videos**: `cypress/videos/`

## CI/CD Execution

### CircleCI

```bash
# Triggered automatically on push
# See .circleci/config.yml for configuration
```

### GitHub Actions

```bash
# PR Tests - automatic on pull requests
# Main Tests - automatic on main branch push
# Scheduled Tests - daily at 2 AM UTC
```

### Jenkins

```bash
# Configure in Jenkins:
# New Item → Pipeline → Pipeline from SCM
# Script Path: Jenkinsfile
```

## Performance Optimization

### Parallel Execution

```bash
# Set number of parallel workers
CYPRESS_WORKERS=4 pnpm test:all
```

### Video Recording

```bash
# Disable videos for faster execution
CYPRESS_VIDEO=false pnpm test

# Enable videos
CYPRESS_VIDEO=true pnpm test
```

### Screenshots

```bash
# Only on failure (default)
CYPRESS_SCREENSHOT_ON_RUN_FAILURE=true pnpm test

# Disable screenshots
CYPRESS_SCREENSHOT_ON_RUN_FAILURE=false pnpm test
```

## Troubleshooting

### Tests Failing Locally

1. **Check application is running**:
   ```bash
   curl http://localhost:3001
   ```

2. **Verify environment variables**:
   ```bash
   cat .env
   ```

3. **Clear Cypress cache**:
   ```bash
   pnpm cypress cache clear
   pnpm cypress install
   ```

### Tests Timing Out

1. **Increase timeouts** in `cypress.config.ts`:
   ```typescript
   defaultCommandTimeout: 20000,
   pageLoadTimeout: 120000,
   ```

2. **Use explicit waits**:
   ```typescript
   cy.waitForElement(selector, 15000);
   ```

### Element Not Found

1. **Use better selectors**:
   ```typescript
   // Prefer data-testid
   cy.get('[data-testid="submit-button"]');
   
   // Over class names
   cy.get('.submit-btn'); // Less stable
   ```

2. **Add waits**:
   ```typescript
   cy.waitForPageLoad();
   cy.waitForElement('[data-testid="submit-button"]');
   ```

### Network Issues

1. **Stub API calls** during development:
   ```typescript
   cy.intercept('GET', '/api/users', { fixture: 'users.json' });
   ```

2. **Check network in DevTools** when running in headed mode

## Best Practices

1. **Use descriptive test names**
2. **Follow AAA pattern** (Arrange, Act, Assert)
3. **Avoid hard-coded waits** (`cy.wait(5000)`)
4. **Use data-testid attributes** for stable selectors
5. **Keep tests independent** and idempotent
6. **Clean up test data** after tests
7. **Use Page Object Model** for maintainability
8. **Run tests locally** before pushing


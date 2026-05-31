# Getting Started Guide

Welcome to the Cypress E2E BDD Framework! This guide will help you get up and running in about 10 minutes.

## Prerequisites Check

Before starting, ensure you have:

```bash
# Check Node.js version (should be 18+)
node --version

# Install pnpm if you don't have it
npm install -g pnpm

# Verify pnpm installation
pnpm --version
```

## Step 1: Clone and Install (2 minutes)

```bash
# Clone the repository
git clone https://github.com/shanaka-qe/cypress-e2e-bdd-framework-starter.git
cd cypress-e2e-bdd-framework-starter

# Install dependencies
pnpm install

# This will also install Cypress binary automatically
```

## Step 2: Configure Environment (2 minutes)

```bash
# Copy the environment template
cp env.example .env

# Open .env in your favorite editor
nano .env  # or code .env, vim .env, etc.
```

**Minimum required configuration** in `.env`:

```bash
# Update these with your application URLs
WEBAPP_BASE_URL=http://localhost:3001
ADMIN_BASE_URL=http://localhost:3021
MCP_BASE_URL=http://localhost:3010
```

> 💡 **Tip**: If you only have one application, just update `WEBAPP_BASE_URL` and you're good to go!

## Step 3: Verify Setup (1 minute)

```bash
# Verify Cypress installation
pnpm cypress verify

# Run TypeScript check
pnpm type-check

# Run linting
pnpm lint
```

If all commands complete successfully, you're ready to go! ✅

## Step 4: Run Your First Tests (2 minutes)

### Option A: Interactive Mode (Recommended for beginners)

```bash
# Open Cypress Test Runner
pnpm cy:open
```

This opens an interactive UI where you can:
- See all your tests
- Run tests with visual feedback
- Debug step-by-step
- See time-travel debugging

### Option B: Headless Mode (Faster)

```bash
# Run smoke tests
pnpm test:smoke

# Run all tests
pnpm test:all
```

## Step 5: Explore the Framework (3 minutes)

### Understanding the Structure

```
Project Root
├── cypress/
│   ├── e2e/              ← Traditional Cypress tests go here
│   ├── features/         ← BDD feature files go here
│   └── support/          ← Helpers, commands, page objects
├── config/               ← Configuration files
└── documentation/        ← Detailed guides
```

### Key Files to Know

1. **`cypress.config.ts`** - Main Cypress configuration
2. **`.env`** - Your environment variables
3. **`cypress/support/commands.ts`** - Custom Cypress commands
4. **`cypress/support/pages/`** - Page Object Model classes

## Your First Test

Let's create a simple test:

```bash
# Create a test file
mkdir -p cypress/e2e/my-app/ui
```

Create `cypress/e2e/my-app/ui/first-test.cy.ts`:

```typescript
describe('My First Test', () => {
  it('should load the application', () => {
    // Visit your application
    cy.visit('/');
    
    // Verify the page loaded
    cy.get('body').should('be.visible');
    
    // Take a screenshot
    cy.screenshot('first-test-success');
  });
});
```

Run it:

```bash
pnpm cypress run --spec "cypress/e2e/my-app/ui/first-test.cy.ts"
```

## Your First BDD Test

Create `cypress/features/my-app/basic.feature`:

```gherkin
Feature: Basic Application Access

  @smoke
  Scenario: User can access the application
    Given I visit the application
    Then I should see the page loaded
```

Create step definitions in `cypress/features/steps/my-app/basic-steps.ts`:

```typescript
import { Given, Then } from '@badeball/cypress-cucumber-preprocessor';

Given('I visit the application', () => {
  cy.visit('/');
});

Then('I should see the page loaded', () => {
  cy.get('body').should('be.visible');
});
```

Run it:

```bash
pnpm test:bdd
```

## Common Commands Reference

### Running Tests

```bash
# Interactive mode
pnpm cy:open

# Smoke tests (fast, critical tests)
pnpm test:smoke

# All tests
pnpm test:all

# Specific application
pnpm test:webapp:ui
pnpm test:webapp:api

# BDD tests
pnpm test:bdd
```

### Development

```bash
# Lint code
pnpm lint

# Fix linting issues
pnpm lint:fix

# Type check
pnpm type-check

# Format code
pnpm format
```

### Reports

```bash
# Generate Allure report
pnpm allure:generate

# Open Allure report
pnpm allure:open

# Serve Allure report (with live reload)
pnpm allure:serve
```

## Next Steps

### 1. Read the Documentation

Start with these guides:

- **[Configuration Guide](configuration-guide.md)** - Understand how configuration works
- **[Test Execution](test-execution.md)** - Learn all about running tests
- **[BDD Testing](bdd-testing.md)** - Master BDD with Cucumber

### 2. Explore Example Tests

Check out the example tests to understand patterns:

```bash
# View example traditional test
cat cypress/e2e/webapp/ui/smoke.cy.ts

# View example BDD feature
cat cypress/features/webapp/navigation.feature

# View example page object
cat cypress/support/pages/webapp/HomePage.ts
```

### 3. Write Your Own Tests

Start writing tests for your application:

1. Create page objects in `cypress/support/pages/your-app/`
2. Write tests in `cypress/e2e/your-app/`
3. Create BDD features in `cypress/features/your-app/`
4. Add step definitions in `cypress/features/steps/your-app/`

### 4. Set Up CI/CD

The framework includes pre-configured CI/CD:

- **GitHub Actions** - Automatic (just push to GitHub)
- **CircleCI** - Connect your repo at circleci.com
- **Jenkins** - Configure pipeline in Jenkins

See [CI/CD Setup Guide](ci-cd-setup.md) for details.

## Tips for Success

### 1. Use the Page Object Model

✅ **Good:**
```typescript
const homePage = new HomePage();
homePage.visit();
homePage.clickDocumentHubTab();
```

❌ **Bad:**
```typescript
cy.visit('/');
cy.get('.tab-document-hub').click();
```

### 2. Prefer data-testid Selectors

✅ **Good:**
```typescript
cy.get('[data-testid="submit-button"]')
```

❌ **Bad:**
```typescript
cy.get('.btn-blue-500.rounded.px-4')
```

### 3. Use Custom Commands

✅ **Good:**
```typescript
cy.loginWebapp();
cy.waitForPageLoad();
```

❌ **Bad:**
```typescript
cy.visit('/login');
cy.get('#email').type('user@example.com');
cy.get('#password').type('password');
cy.get('button[type="submit"]').click();
cy.wait(2000);
```

### 4. Write Descriptive Test Names

✅ **Good:**
```typescript
it('should display error message when login fails with invalid credentials', () => {
  // test code
});
```

❌ **Bad:**
```typescript
it('test 1', () => {
  // test code
});
```

## Troubleshooting Quick Fixes

### Tests Fail to Connect to Application

```bash
# 1. Check application is running
curl http://localhost:3001

# 2. Verify .env file
cat .env | grep WEBAPP_BASE_URL

# 3. Update baseUrl if needed
```

### Cypress Not Found

```bash
# Reinstall Cypress
pnpm cypress install --force
pnpm cypress verify
```

### TypeScript Errors

```bash
# Check for errors
pnpm type-check

# Often fixed by installing dependencies
pnpm install
```

### Port Already in Use

```bash
# Find and kill process using the port
lsof -ti:3001 | xargs kill -9
```

## Getting Help

### Resources

- 📚 **[Full Documentation](./)** - Comprehensive guides
- 🐛 **[Troubleshooting Guide](troubleshooting.md)** - Common issues
- 💬 **[GitHub Discussions](https://github.com/shanaka-qe/cypress-e2e-bdd-framework-starter/discussions)** - Ask questions
- 🎯 **[GitHub Issues](https://github.com/shanaka-qe/cypress-e2e-bdd-framework-starter/issues)** - Report bugs

### Community

- Cypress Documentation: https://docs.cypress.io
- Cucumber Preprocessor: https://github.com/badeball/cypress-cucumber-preprocessor
- Allure Reports: https://docs.qameta.io/allure/

## What's Next?

Now that you're set up, you can:

1. ✅ Create your first real test
2. ✅ Explore BDD testing
3. ✅ Set up CI/CD
4. ✅ Add more test coverage
5. ✅ Customize for your needs

**Happy Testing! 🎉**

---

**Need more help?** Check out our [comprehensive documentation](./) or join our [community discussions](https://github.com/shanaka-qe/cypress-e2e-bdd-framework-starter/discussions).


# Framework Setup & Important Notes

## ⚠️ Important: This is a Template/Reference Architecture

This repository is a **starter template** and **reference architecture** for building Cypress E2E BDD test frameworks. It demonstrates professional patterns, structure, and best practices for enterprise-grade test automation.

### What This Template Provides

✅ **Complete Architecture**
- Multi-application test structure
- BDD with Cucumber Preprocessor integration
- Page Object Model pattern
- CI/CD pipelines (GitHub Actions, CircleCI, Jenkins)
- Comprehensive configuration management
- Test data fixtures and helpers

✅ **Professional Patterns**
- Environment-based configuration
- Role-based testing helpers
- Reusable components (Header, Sidebar, Modal)
- Custom Cypress commands
- Allure reporting integration
- Test isolation strategies

### What Requires Implementation

The template includes example test files that reference application implementations. **You will need to:**

1. **Replace Example Tests** with your own application tests
2. **Implement Page Objects** for your specific application
3. **Configure Application URLs** in `.env` and config files
4. **Add Your API Clients** if testing APIs
5. **Remove or adapt** example tests in `cypress/e2e/` directory
6. **Update BDD features** to match your application's behavior

## 🚀 Quick Start for New Projects

### Option 1: Start Fresh (Recommended)

```bash
# 1. Clone the repository
git clone https://github.com/shanaka-qe/cypress-e2e-bdd-framework-starter.git
cd cypress-e2e-bdd-framework

# 2. Install dependencies
pnpm install

# 3. Remove example tests (optional)
rm -rf cypress/e2e/webapp cypress/e2e/adminapp
rm -rf cypress/features/webapp cypress/features/adminapp

# 4. Create your first test
mkdir -p cypress/e2e/your-app/ui

# Create a simple smoke test
cat > cypress/e2e/your-app/ui/smoke.cy.ts << 'EOF'
describe('Your App Smoke Tests', () => {
  it('should load homepage', () => {
    cy.visit('/');
    cy.get('body').should('be.visible');
  });
});
EOF

# 5. Configure your environment
cp env.example .env
# Edit .env with your application URL

# 6. Run your test
pnpm test
```

### Option 2: Adapt Existing Tests

If you want to adapt the existing test structure:

```bash
# 1. Update configuration
cp env.example .env
# Edit .env with your URLs

# 2. Implement page objects for your app
# See: cypress/support/pages/

# 3. Update test files to match your implementation
# See: cypress/e2e/*/

# 4. Update BDD features
# See: cypress/features/
```

## 📝 TypeScript Compilation Notes

The template includes reference implementations that may not compile without the actual application code. This is **intentional** and **expected**.

### To Use This Template:

1. **For Learning**: Study the patterns, structure, and configurations
2. **For Starting**: Remove example tests and build your own
3. **For Reference**: Use as a guide for your implementation

### To Fix Compilation Errors:

Either:
- **Remove example test files** you don't need
- **Implement the missing page objects** for your application
- **Update imports** to match your structure
- **Configure your application URLs** in `.env`

## 🛠️ Core Dependencies

The template requires these core dependencies (already in package.json):

```json
{
  "@badeball/cypress-cucumber-preprocessor": "^21.0.2",
  "@shelex/cypress-allure-plugin": "^2.41.2",
  "cypress": "^13.16.1",
  "typescript": "^5.8.3"
}
```

## 📚 What To Keep vs. What To Modify

### ✅ Keep As-Is
- `/config/` - Configuration structure
- `/.github/workflows/` - CI/CD pipelines
- `/.circleci/` - CircleCI configuration
- `/documentation/` - Guides and references
- Core structure and patterns
- `cypress/support/` - Support files and helpers

### 🔧 Modify For Your Project
- `/cypress/e2e/` - Replace with your tests
- `/cypress/features/` - Replace with your BDD scenarios
- `/cypress/support/pages/` - Implement your page objects
- `.env` - Update with your URLs and credentials
- `package.json` - Update name, version, repository

### 🗑️ Safe To Remove
- `/cypress/e2e/webapp/` - Example webapp tests
- `/cypress/e2e/adminapp/` - Example admin tests
- `/cypress/features/webapp/` - Example BDD features
- `/references/` - Reference Playwright project (optional)

## 🎯 Recommended First Steps

### 1. Study the Structure (30 min)
- Review `/documentation/` folder
- Understand the config hierarchy
- Review BDD integration setup
- Check CI/CD configurations

### 2. Set Up Your Environment (15 min)
```bash
# Copy environment template
cp env.example .env

# Edit with your application URLs
nano .env

# Verify setup
pnpm install
pnpm cypress verify
```

### 3. Create Your First Test (30 min)
```bash
# Create test directory
mkdir -p cypress/e2e/your-app/ui

# Create a simple test
cat > cypress/e2e/your-app/ui/smoke.cy.ts << 'EOF'
describe('Smoke Tests', () => {
  it('should access application', () => {
    cy.visit(Cypress.env('webappBaseUrl'));
    cy.get('body').should('be.visible');
  });
});
EOF

# Run it
pnpm test
```

### 4. Add BDD Tests (optional - 45 min)
```bash
# Create feature file
mkdir -p cypress/features/your-app
cat > cypress/features/your-app/smoke.feature << 'EOF'
Feature: Basic Functionality
  
  @smoke
  Scenario: Application loads
    Given I visit the application
    Then the page should be visible
EOF

# Create step definitions
mkdir -p cypress/features/steps/your-app
# Add step definitions in TypeScript
```

### 5. Configure CI/CD (30 min)
```bash
# GitHub Actions - already configured
# Just push to GitHub

# Update secrets in repository settings
# - WEBAPP_BASE_URL
# - ADMIN_BASE_URL (if applicable)
```

## ❓ FAQ

### Why does TypeScript show errors?

The template includes reference implementations that depend on actual application code. This is a **template/reference architecture**, not a complete application.

**Solution**: Remove example tests or implement the required page objects for your application.

### Can I use this in production?

Yes! The architecture and patterns are production-ready. You need to:
1. Implement your page objects
2. Write your tests
3. Configure for your environment
4. Add any application-specific logic

### Do I need all the dependencies?

Core dependencies (Cypress, TypeScript, Cucumber Preprocessor, Allure) are required. The framework is designed to work with these out of the box.

### How do I handle the example tests?

Choose one approach:
1. **Remove example tests**: `rm -rf cypress/e2e/webapp cypress/e2e/adminapp`
2. **Adapt them**: Update selectors and logic for your application
3. **Use as reference**: Keep them and create new tests alongside

### What about multi-application testing?

The framework supports testing multiple applications (webapp, adminapp, mcp-server). If you only have one application:
- Keep only the webapp configuration
- Remove adminapp and mcp-server configs
- Simplify the config structure

### How do I customize the reporting?

Allure reporting is configured out of the box. You can customize:
- `cypress/support/e2e.ts` - Allure setup
- `cypress.config.ts` - Report paths
- CI/CD pipelines - Artifact storage

## 🔧 Customization Guide

### Adding a New Application

1. **Create application config**:
```typescript
// config/applications/your-app.config.ts
export interface YourAppConfig {
  baseUrl: string;
  timeout: number;
  // ... other settings
}

export const yourAppConfig: YourAppConfig = {
  baseUrl: process.env.YOUR_APP_BASE_URL || 'http://localhost:3000',
  timeout: 30000,
};
```

2. **Update environment configs**:
```typescript
// config/environments/dev.config.ts
export const devConfig = {
  // ... existing config
  yourApp: {
    baseUrl: 'http://localhost:3000',
    timeout: 60000,
  },
};
```

3. **Create page objects**:
```bash
mkdir -p cypress/support/pages/your-app
```

4. **Add test directory**:
```bash
mkdir -p cypress/e2e/your-app/{ui,api,integration}
```

### Removing an Application

```bash
# Remove configuration
rm config/applications/adminapp.config.ts

# Remove tests
rm -rf cypress/e2e/adminapp

# Remove features
rm -rf cypress/features/adminapp

# Remove page objects
rm -rf cypress/support/pages/adminapp

# Update environment configs to remove references
```

## 📧 Support

- 📖 [Full Documentation](./)
- 🎓 [Getting Started Guide](getting-started.md)
- 🤝 [Contributing Guide](../CONTRIBUTING.md)
- 💬 [GitHub Discussions](https://github.com/shanaka-qe/cypress-e2e-bdd-framework-starter/discussions)
- 🐛 [GitHub Issues](https://github.com/shanaka-qe/cypress-e2e-bdd-framework-starter/issues)

---

**Remember**: This is a **professional reference architecture** and **starter template**. It's meant to be adapted to your specific application, not used as-is without modification.

**The real value** is in the architecture, patterns, and best practices it demonstrates.


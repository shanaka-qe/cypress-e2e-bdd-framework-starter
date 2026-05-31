# Development Workflow

## Getting Started

### Initial Setup

```bash
# Clone repository
git clone https://github.com/shanaka-qe/cypress-e2e-bdd-framework-starter.git
cd cypress-e2e-bdd-framework-starter

# Install dependencies
pnpm install

# Configure environment
cp env.example .env
# Edit .env with your settings

# Verify setup
pnpm cypress verify
pnpm lint
pnpm type-check
```

## Development Workflow

### 1. Create Feature Branch

```bash
git checkout -b feature/your-feature-name
```

### 2. Write Tests

Follow the Test-Driven Development (TDD) approach:

```typescript
// 1. Write failing test
it('should do something', () => {
  const page = new YourPage();
  page.visit();
  page.doSomething();
  // This will fail initially
});

// 2. Implement functionality (in your app)
// 3. Test passes
// 4. Refactor if needed
```

### 3. Run Tests Locally

```bash
# Run in interactive mode
pnpm cy:open

# Run smoke tests
pnpm test:smoke

# Run specific tests
pnpm cypress run --spec "cypress/e2e/your-test.cy.ts"
```

### 4. Code Quality Checks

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

### 5. Commit Changes

```bash
# Stage changes
git add .

# Commit with conventional commit message
git commit -m "feat: add new test for feature X"
```

### 6. Push and Create PR

```bash
# Push to remote
git push origin feature/your-feature-name

# Create PR on GitHub
```

## Commit Message Conventions

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```bash
# Feature
git commit -m "feat: add login test for admin app"

# Bug fix
git commit -m "fix: correct selector in navigation test"

# Documentation
git commit -m "docs: update BDD testing guide"

# Refactoring
git commit -m "refactor: improve page object structure"

# Tests
git commit -m "test: add regression tests for document upload"

# Chore
git commit -m "chore: update dependencies"
```

## Code Review Guidelines

### For Authors

1. **Write descriptive PR title and description**
2. **Keep PRs focused** - one feature/fix per PR
3. **Add tests** for new functionality
4. **Ensure CI passes** before requesting review
5. **Respond to feedback** promptly

### For Reviewers

1. **Check test coverage** - are tests comprehensive?
2. **Verify code quality** - follows patterns and standards?
3. **Test locally** if significant changes
4. **Provide constructive feedback**
5. **Approve when satisfied**

## Branching Strategy

```
main
  ├── develop
  │   ├── feature/new-feature
  │   ├── bugfix/fix-issue
  │   └── refactor/improve-code
  └── hotfix/critical-fix
```

### Branch Types

- **main**: Production-ready code
- **develop**: Integration branch
- **feature/**: New features
- **bugfix/**: Bug fixes
- **refactor/**: Code improvements
- **hotfix/**: Critical production fixes

## Testing Best Practices

### Page Object Model

```typescript
// cypress/support/pages/YourPage.ts
export class YourPage extends BasePage {
  private readonly selectors = {
    submitButton: '[data-testid="submit"]',
    inputField: '[data-testid="input"]',
  };

  fillForm(data: string): void {
    this.typeInto(this.selectors.inputField, data);
  }

  submit(): void {
    this.clickElement(this.selectors.submitButton);
  }
}
```

### Test Structure

```typescript
describe('Feature Name', () => {
  let page: YourPage;

  beforeEach(() => {
    page = new YourPage();
    page.visit();
  });

  it('should perform action', () => {
    // Arrange
    const testData = 'test';

    // Act
    page.fillForm(testData);
    page.submit();

    // Assert
    cy.contains('Success').should('be.visible');
  });
});
```

### BDD Scenarios

```gherkin
Feature: User Login

  @smoke
  Scenario: Successful login
    Given I am on the login page
    When I enter valid credentials
    Then I should see the dashboard
```

## File Organization

```
New Test Checklist:
□ Create/update page object
□ Add test file in appropriate directory
□ Create BDD feature file (if applicable)
□ Add step definitions (if BDD)
□ Update fixtures if needed
□ Add to appropriate test suite
```

## Code Standards

### TypeScript

- Use strict typing
- Avoid `any` type
- Export interfaces
- Use meaningful names

### Selectors

```typescript
// Prefer (in order):
cy.get('[data-testid="element"]');     // 1. Test ID
cy.get('[aria-label="Submit"]');       // 2. ARIA labels
cy.get('button[type="submit"]');       // 3. Semantic HTML
cy.contains('button', 'Submit');       // 4. Text content
cy.get('.btn-submit');                 // 5. Class (least preferred)
```

### Assertions

```typescript
// Specific assertions
cy.get('[data-testid="status"]').should('have.text', 'Active');

// Multiple assertions
cy.get('[data-testid="form"]')
  .should('be.visible')
  .and('not.be.disabled');

// Custom assertions
cy.get('[data-testid="list"]')
  .children()
  .should('have.length.greaterThan', 0);
```

## Debugging Techniques

### 1. Cypress Test Runner

```bash
pnpm cy:open
```

Benefits:
- Visual feedback
- Time travel debugging
- Console logs
- Network inspection

### 2. Debug Commands

```typescript
cy.debug();      // Pause and debug
cy.pause();      // Pause execution
cy.log('msg');   // Log to Command Log
```

### 3. Screenshots

```typescript
cy.screenshot('debug-point');
```

### 4. Video Recording

```bash
CYPRESS_VIDEO=true pnpm test:headed
```

## Performance Optimization

### 1. Minimize Network Requests

```typescript
// Stub unnecessary API calls
cy.intercept('GET', '/api/analytics', { statusCode: 200 });
```

### 2. Use Fixtures

```typescript
// Avoid creating test data via UI
cy.fixture('users').then((users) => {
  cy.createUser(users[0]); // Via API
});
```

### 3. Parallel Execution

```bash
CYPRESS_WORKERS=4 pnpm test:regression
```

## Continuous Improvement

### Regular Tasks

- **Weekly**: Review and update dependencies
- **Monthly**: Refactor flaky tests
- **Quarterly**: Performance audit
- **Annually**: Architecture review

### Metrics to Track

- Test execution time
- Test pass rate
- Code coverage
- Flaky test rate
- PR cycle time

## Useful Commands

```bash
# Development
pnpm cy:open              # Interactive mode
pnpm test:smoke           # Quick smoke tests
pnpm lint:fix             # Auto-fix linting

# Debugging
DEBUG=cypress:* pnpm test # Debug output
pnpm test:headed          # See browser

# Maintenance
pnpm clean                # Clean artifacts
pnpm allure:clean         # Clean reports
pnpm cypress cache clear  # Clear Cypress cache

# CI/CD
pnpm ci:test              # CI smoke tests
pnpm ci:full              # CI full suite
```

## Troubleshooting

### Common Issues

1. **Tests pass locally, fail in CI**
   - Check environment variables
   - Verify timing/network differences
   - Review CI logs

2. **Flaky tests**
   - Add explicit waits
   - Improve selectors
   - Check for race conditions

3. **Slow tests**
   - Stub unnecessary requests
   - Use fixtures
   - Optimize selectors

4. **Type errors**
   - Run `pnpm type-check`
   - Update TypeScript types
   - Fix any/unknown types

## Resources

- [Cypress Documentation](https://docs.cypress.io)
- [Cucumber Preprocessor](https://github.com/badeball/cypress-cucumber-preprocessor)
- [Allure Reports](https://docs.qameta.io/allure/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)


# Contributing to Cypress E2E BDD Framework

First off, thank you for considering contributing to this project! 🎉

This project is a community effort, and we welcome contributions of all kinds - from code to documentation, bug reports to feature suggestions.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Commit Message Guidelines](#commit-message-guidelines)
- [Testing Guidelines](#testing-guidelines)

## Code of Conduct

This project and everyone participating in it is governed by our commitment to fostering an open and welcoming environment. We pledge to make participation in our project a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity and expression, level of experience, nationality, personal appearance, race, religion, or sexual identity and orientation.

### Our Standards

**Examples of behavior that contributes to creating a positive environment include:**

- Using welcoming and inclusive language
- Being respectful of differing viewpoints and experiences
- Gracefully accepting constructive criticism
- Focusing on what is best for the community
- Showing empathy towards other community members

**Examples of unacceptable behavior include:**

- The use of sexualized language or imagery and unwelcome sexual attention or advances
- Trolling, insulting/derogatory comments, and personal or political attacks
- Public or private harassment
- Publishing others' private information without explicit permission
- Other conduct which could reasonably be considered inappropriate in a professional setting

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues as you might find that the problem has already been reported. When creating a bug report, include as many details as possible:

See our [Templates Guide](documentation/templates.md) for the complete Bug Report template.

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, include:

See our [Templates Guide](documentation/templates.md) for the complete Feature Request template.

### Contributing Code

1. **Fork the repository** and create your branch from `main`
2. **Make your changes** following our coding standards
3. **Add tests** if you've added code that should be tested
4. **Update documentation** if you've changed functionality
5. **Ensure tests pass** locally
6. **Submit a pull request**

### Improving Documentation

Documentation improvements are always welcome! This includes:

- Fixing typos or clarifying existing documentation
- Adding examples or use cases
- Creating new guides or tutorials
- Translating documentation (if applicable)

## Development Setup

### Prerequisites

- Node.js 18+
- pnpm 8+
- Git

### Setup Steps

```bash
# 1. Fork and clone the repository
git clone https://github.com/YOUR_USERNAME/cypress-e2e-bdd-framework-starter.git
cd cypress-e2e-bdd-framework-starter

# 2. Install dependencies
pnpm install

# 3. Create a branch for your changes
git checkout -b feature/your-feature-name

# 4. Set up environment
cp env.example .env
# Edit .env with test URLs

# 5. Verify setup
pnpm lint
pnpm type-check
pnpm test:smoke
```

### Project Commands

```bash
# Run tests
pnpm test:smoke           # Quick smoke tests
pnpm test:all             # All tests
pnpm cy:open              # Interactive mode

# Code quality
pnpm lint                 # Check for linting errors
pnpm lint:fix             # Auto-fix linting errors
pnpm type-check           # TypeScript type checking
pnpm format               # Format code with Prettier

# Reports
pnpm allure:generate      # Generate Allure report
pnpm allure:open          # View Allure report
```

## Pull Request Process

### Before Submitting

1. **Update documentation** - Ensure README and docs reflect any changes
2. **Add tests** - New features should include appropriate tests
3. **Run all checks** - Lint, type-check, and test locally
4. **Update CHANGELOG** - Add entry for your changes (if applicable)

### PR Checklist

- [ ] Code follows project coding standards
- [ ] Tests added/updated and passing
- [ ] Documentation updated
- [ ] Commit messages follow guidelines
- [ ] PR description clearly explains changes
- [ ] No merge conflicts
- [ ] Linked to relevant issue (if applicable)

### PR Template

See our [Templates Guide](documentation/templates.md) for the complete Pull Request template.

### Review Process

1. **Automated Checks** - CI/CD will run automatically
2. **Code Review** - Maintainers will review your code
3. **Feedback** - Address any requested changes
4. **Approval** - PR will be approved when ready
5. **Merge** - Maintainers will merge your PR

## Coding Standards

### TypeScript

```typescript
// ✅ Good: Use explicit types
function calculateTotal(price: number, quantity: number): number {
  return price * quantity;
}

// ❌ Bad: Avoid 'any'
function calculateTotal(price: any, quantity: any): any {
  return price * quantity;
}

// ✅ Good: Use interfaces for objects
interface User {
  name: string;
  email: string;
}

// ✅ Good: Export types
export interface PageConfig {
  url: string;
  timeout: number;
}
```

### Naming Conventions

```typescript
// Classes: PascalCase
class HomePage extends BasePage {}

// Functions/Methods: camelCase
function navigateToPage() {}

// Constants: UPPER_SNAKE_CASE
const DEFAULT_TIMEOUT = 30000;

// Files: kebab-case
// navigation-helper.ts
// home-page.ts
```

### File Organization

```typescript
// Order: imports, interfaces, implementation, exports

// 1. Imports
import { BasePage } from './BasePage';

// 2. Interfaces/Types
export interface HomePageConfig {
  url: string;
}

// 3. Class implementation
export class HomePage extends BasePage {
  // Private properties first
  private readonly selectors = {};
  
  // Constructor
  constructor() {
    super('/');
  }
  
  // Public methods
  public visit(): void {
    // implementation
  }
  
  // Private methods
  private helper(): void {
    // implementation
  }
}
```

### Selectors

Prefer stable selectors in this order:

```typescript
// 1. data-testid (most stable)
cy.get('[data-testid="submit-button"]');

// 2. ARIA labels
cy.get('[aria-label="Submit Form"]');

// 3. Semantic HTML with attributes
cy.get('button[type="submit"]');

// 4. Text content (less stable)
cy.contains('button', 'Submit');

// 5. Classes (least stable - avoid if possible)
cy.get('.btn-submit');
```

### Comments

```typescript
// ✅ Good: Explain WHY, not WHAT
// Retry login on 429 rate limit errors
if (response.status === 429) {
  await retry();
}

// ❌ Bad: Obvious comments
// Click the button
cy.get('button').click();

/**
 * ✅ Good: JSDoc for public methods
 * Logs in to the application with provided credentials
 * @param email - User email address
 * @param password - User password
 * @throws {Error} If login fails
 */
public login(email: string, password: string): void {
  // implementation
}
```

## Commit Message Guidelines

We follow [Conventional Commits](https://www.conventionalcommits.org/) specification.

### Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation changes
- **style**: Code style changes (formatting, missing semi-colons, etc.)
- **refactor**: Code refactoring
- **test**: Adding or updating tests
- **chore**: Maintenance tasks

### Examples

```bash
# Feature
git commit -m "feat(auth): add login helper function"

# Bug fix
git commit -m "fix(navigation): correct selector for menu toggle"

# Documentation
git commit -m "docs(readme): add BDD testing section"

# Refactoring
git commit -m "refactor(pages): improve base page structure"

# With body and footer
git commit -m "feat(reporting): add Allure report integration

Integrate Allure reporting for better test visualization
- Add @shelex/cypress-allure-plugin
- Configure report generation
- Update CI/CD to publish reports

Closes #123"
```

## Testing Guidelines

### Writing Tests

```typescript
// ✅ Good: Descriptive test names
it('should display error message when login fails with invalid credentials', () => {
  // test
});

// ❌ Bad: Vague test names
it('login test', () => {
  // test
});

// ✅ Good: Arrange-Act-Assert pattern
it('should add item to cart', () => {
  // Arrange
  const product = { name: 'Widget', price: 10 };
  
  // Act
  cartPage.addProduct(product);
  
  // Assert
  cartPage.verifyProductInCart(product.name);
});

// ✅ Good: Use Page Objects
it('should navigate to settings', () => {
  const homePage = new HomePage();
  homePage.visit();
  homePage.navigateToSettings();
});
```

### Test Organization

```typescript
describe('Feature Name', () => {
  // Setup
  let page: HomePage;
  
  beforeEach(() => {
    page = new HomePage();
    page.visit();
  });
  
  // Group related tests
  describe('Navigation', () => {
    it('should navigate to overview', () => {
      // test
    });
    
    it('should navigate to settings', () => {
      // test
    });
  });
  
  describe('User Actions', () => {
    it('should submit form', () => {
      // test
    });
  });
});
```

## Questions?

Feel free to:
- Open an issue with the `question` label
- Start a discussion in [GitHub Discussions](https://github.com/shanaka-qe/cypress-e2e-bdd-framework-starter/discussions)
- Reach out to maintainers

## Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- Special badges for significant contributions

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

**Thank you for contributing!** 🙏

Your efforts help make this project better for everyone in the QA community.


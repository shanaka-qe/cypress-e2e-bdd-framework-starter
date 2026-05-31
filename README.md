# Cypress E2E BDD Framework

[![Cypress](https://img.shields.io/badge/Cypress-13.16.1-green.svg)](https://www.cypress.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue.svg)](https://www.typescriptlang.org/)
[![BDD](https://img.shields.io/badge/BDD-Cucumber-yellow.svg)](https://github.com/badeball/cypress-cucumber-preprocessor)
[![Allure](https://img.shields.io/badge/Reports-Allure-orange.svg)](https://docs.qameta.io/allure/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

> **Enterprise-grade test automation framework for multi-application testing with Cypress, Cucumber BDD, and Allure reporting**

**Author:** Shanaka Fernando  
**LinkedIn:** https://www.linkedin.com/in/shanaka-qe/

## 📢 About This Project

**This is a sample starter project** derived from a real-world, large-scale E2E workflow automation framework. It has been generalized and sanitized to serve as a professional template for the QA community. The original project handled complex multi-application workflows, comprehensive cross-platform testing, and enterprise-grade reporting in a production environment.

This starter template preserves the enterprise-grade architecture, best practices, and patterns that proved successful in real-world scenarios, making it an ideal foundation for building robust Cypress test automation frameworks.

---

A comprehensive, scalable, and maintainable end-to-end testing framework built with Cypress and Cucumber BDD. Designed for testing multiple applications (WebApp, AdminApp, API Server) with a professional architecture suitable for enterprise environments.

## 🏗️ Framework Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          CYPRESS E2E BDD FRAMEWORK                          │
│                         Multi-App Testing Architecture                      │
└─────────────────────────────────────────────────────────────────────────────┘

                                 ┌──────────────┐
                                 │   CI/CD      │
                                 │ ─────────    │
                                 │  CircleCI    │
                                 │  GitHub      │
                                 │  Jenkins     │
                                 └──────┬───────┘
                                        │
                          ┌─────────────▼─────────────┐
                          │   Test Execution Layer    │
                          │                           │
                          │  ┌─────────────────────┐  │
                          │  │   Cypress Runner    │  │
                          │  └─────────────────────┘  │
                          └─────────────┬─────────────┘
                                        │
                 ┌──────────────────────┼──────────────────────┐
                 │                      │                      │
        ┌────────▼────────┐    ┌───────▼────────┐    ┌───────▼────────┐
        │  Traditional    │    │  BDD (Gherkin) │    │  API Tests     │
        │  Cypress Tests  │    │  Feature Files │    │  Direct        │
        │  (.cy.ts)       │    │  (.feature)    │    │  Integration   │
        └────────┬────────┘    └─────────┬──────┘    └──────────┬─────┘
                 │                       │                      │
                 │              ┌────────▼────────┐             │
                 │              │  Step Defs      │             │
                 │              │  (BDD->Code)    │             │
                 │              └────────┬────────┘             │
                 │                       │                      │
                 └───────────────────────┼──────────────────────┘
                                         │
                          ┌──────────────▼──────────────┐
                          │    Page Object Layer        │
                          │                             │
                          │  ┌────────┐  ┌──────────┐   │
                          │  │WebApp  │  │AdminApp  │   │
                          │  │Pages   │  │Pages     │   │
                          │  └────────┘  └──────────┘   │
                          │                             │
                          │  ┌─────────────────────┐    │
                          │  │  Shared Components  │    │
                          │  │  (Header, Sidebar)  │    │
                          │  └─────────────────────┘    │
                          └──────────────┬──────────────┘
                                         │
                          ┌──────────────▼──────────────┐
                          │   Support & Helpers         │
                          │                             │
                          │  • Navigation Helpers       │
                          │  • API Helpers              │
                          │  • Authentication Helpers   │
                          │  • Custom Commands          │
                          │  • Config Manager           │
                          └──────────────┬──────────────┘
                                         │
                 ┌───────────────────────┼───────────────────────┐
                 │                       │                       │
        ┌────────▼────────┐    ┌────────▼────────┐    ┌────────▼────────┐
        │  Configuration  │    │  Test Data      │    │  Reporting      │
        │                 │    │                 │    │                 │
        │  • Environment  │    │  • Fixtures     │    │  • Allure       │
        │  • Application  │    │  • Factories    │    │  • Cypress      │
        │  • Cypress      │    │  • Seeders      │    │  • JUnit        │
        └─────────────────┘    └─────────────────┘    │  • Screenshots  │
                                                      └─────────────────┘

                          ┌──────────────────────────┐
                          │   Applications Under     │
                          │        Test              │
                          │                          │
                          │  🌐 WebApp               │
                          │  ⚙️  AdminApp            │
                          │  🔌 API/MCP Server       │
                          └──────────────────────────┘

Legend:
  → Data/Control Flow
  ┌─┐ Layer/Component
  • Feature/Capability
```

### Architecture Highlights

- **Multi-Layer Design**: Separation of concerns with dedicated layers for tests, pages, helpers, and configuration
- **Dual Testing Approach**: Support for both traditional Cypress tests and BDD Gherkin scenarios
- **Reusable Components**: Shared page objects, helpers, and utilities across all applications
- **Flexible Configuration**: Environment-based and application-specific configurations
- **CI/CD Integration**: Built-in pipelines for GitHub Actions, CircleCI, and Jenkins
- **Comprehensive Reporting**: Allure reports with screenshots, videos, and detailed test execution data

## ✨ Features

### Core Testing Capabilities
- 🎯 **Multi-Application Support** - Separate configurations for WebApp, AdminApp, and API testing
- 🥒 **BDD Integration** - Gherkin feature files with Cucumber preprocessor for behavior-driven development
- 🧪 **Test Organization** - UI, API, Integration, and Cross-Application test suites
- 🎨 **Page Object Model** - Maintainable test architecture with reusable components
- 📱 **Cross-Browser Testing** - Chrome, Firefox, Edge support
- 📊 **Allure Reporting** - Beautiful, interactive test reports with full details
- ⚡ **Fast Execution** - Parallel test execution and optimized performance

### Advanced Features
- 🌍 **Environment Management** - Development, Staging, and Production configurations with easy switching
- 🔄 **Parallel Execution** - Configurable workers and test sharding for faster feedback
- 🔐 **Authentication Support** - Built-in helpers for login/logout and session management
- 📊 **Comprehensive Reporting** - Allure, Cypress, JUnit reports with screenshots and videos
- 🏗️ **Test Data Management** - Fixtures, factories, and data isolation strategies
- 🔧 **Type-Safe** - Full TypeScript support with strong typing and IntelliSense
- 🧩 **Component Reusability** - Shared components (Header, Modal, Sidebar) across applications

### CI/CD & DevOps
- 🚀 **CI/CD Ready** - Pre-configured pipelines for:
  - **GitHub Actions** (4 workflows: PR tests, main tests, scheduled tests, dependency updates)
  - **CircleCI** (Complete pipeline with parallel execution and nightly tests)
  - **Jenkins** (Jenkinsfile with matrix builds and Allure publishing)
- ⏰ **Scheduled Testing** - Daily regression tests with automatic issue creation on failure
- 🔄 **Automated Dependency Updates** - Weekly security audits and dependency updates with auto-PR creation
- 📦 **Artifact Management** - Automatic upload of test results, screenshots, and videos

### Developer Experience
- 📚 **Comprehensive Documentation** - Detailed guides for configuration, testing, BDD, troubleshooting, and CI/CD
- 🎛️ **Environment Template** - `.env.example` with all configuration options documented
- 🔍 **Debug Mode** - Interactive Test Runner, headed mode, and debugging tools
- 🛡️ **Enhanced Security** - No hardcoded credentials, comprehensive .gitignore, secret management
- 🧪 **Test Isolation** - Automatic cleanup and isolation between test runs
- 📦 **Package Manager** - pnpm for fast, efficient dependency management

## ⚠️ Important Note

**This is a reference architecture and starter template**, not a complete application. The example test files demonstrate patterns and structure but require your application implementation to run. See [Setup Guide](documentation/setup.md) for details on adapting this template for your project.

## 📋 Prerequisites

- **Node.js** 18+ 
- **pnpm** 8+
- **TypeScript** 5.8+
- **Cypress** 13.16+

## 🚀 Quick Start

> 💡 **New to this framework?** Check out our [Getting Started Guide](documentation/getting-started.md) for a detailed walkthrough!
> 
> 📘 **Setting up for your project?** See [Setup Guide](documentation/setup.md) for important information about using this template.

### 1. Clone the Repository

```bash
git clone https://github.com/shanaka-qe/cypress-e2e-bdd-framework-starter.git
cd cypress-e2e-bdd-framework-starter
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Configure Environment

```bash
# Copy the environment template
cp env.example .env

# Edit .env with your application URLs and settings
```

### 4. Run Tests

```bash
# Run all smoke tests
pnpm test:smoke

# Run all tests
pnpm test:all

# Open Cypress Test Runner
pnpm cy:open

# Run specific application tests
pnpm test:webapp:ui
pnpm test:adminapp:api
```

## 📁 Project Structure

```
cypress-e2e-bdd-framework-starter/
├── 📁 .circleci/                       # CircleCI CI/CD Pipeline
│   └── config.yml
│
├── 📁 .github/workflows/               # GitHub Actions Pipelines (disabled by default)
│   ├── pr-tests.yml.disabled           # Pull request tests
│   ├── main-tests.yml.disabled         # Main branch tests
│   ├── scheduled-tests.yml.disabled    # Scheduled regression
│   └── dependency-update.yml.disabled  # Weekly updates
│
├── 📁 config/                          # Test Configuration
│   ├── applications/                   # App-specific configs
│   │   ├── webapp.config.ts
│   │   ├── adminapp.config.ts
│   │   ├── mcp-server.config.ts
│   │   └── shared.config.ts
│   └── environments/                   # Environment configs
│       ├── dev.config.ts
│       ├── staging.config.ts
│       └── prod.config.ts
│
├── 📁 cypress/                         # Cypress Tests & Support
│   ├── e2e/                            # Traditional Cypress Tests
│   │   ├── webapp/                     # WebApp tests
│   │   │   ├── ui/
│   │   │   │   └── smoke.cy.ts
│   │   │   └── api/
│   │   │       └── health-check.cy.ts
│   │   └── adminapp/                   # AdminApp tests
│   │       └── ui/
│   │           └── dashboard.cy.ts
│   │
│   ├── features/                       # BDD Feature Files (Gherkin)
│   │   ├── webapp/                     # WebApp scenarios
│   │   │   └── navigation.feature
│   │   └── steps/                      # Step definitions
│   │       └── shared/
│   │           └── common-steps.ts
│   │
│   ├── support/                        # Support Files
│   │   ├── commands.ts                 # Custom commands
│   │   ├── e2e.ts                      # Global hooks
│   │   ├── pages/                      # Page objects
│   │   │   ├── BasePage.ts
│   │   │   ├── webapp/
│   │   │   │   ├── HomePage.ts
│   │   │   │   └── DocumentHubPage.ts
│   │   │   └── adminapp/
│   │   │       └── DashboardPage.ts
│   │   ├── helpers/                    # Helper functions
│   │   │   ├── NavigationHelper.ts
│   │   │   ├── ApiHelper.ts
│   │   │   └── AuthenticationHelper.ts
│   │   ├── components/                 # Reusable components
│   │   │   ├── HeaderComponent.ts
│   │   │   ├── SidebarComponent.ts
│   │   │   └── ModalComponent.ts
│   │   └── config/                     # Config manager
│   │       ├── ConfigManager.ts
│   │       └── index.ts
│   │
│   └── fixtures/                       # Test data
│       └── example.json
│
├── 📁 documentation/                   # Comprehensive Documentation
│   ├── getting-started.md              # Quick start
│   ├── setup.md                        # Template setup
│   ├── configuration-guide.md          # Setup & config
│   ├── test-execution.md               # Running tests
│   ├── bdd-testing.md                  # BDD guide
│   ├── templates.md                    # Code templates
│   ├── ci-cd-setup.md                  # CI/CD setup
│   ├── development-workflow.md         # Best practices
│   └── troubleshooting.md              # Debugging
│
├── 📄 Jenkinsfile                      # Jenkins pipeline
├── 📄 env.example                      # Environment template
├── 📄 package.json                     # Dependencies & scripts
├── 📄 tsconfig.json                    # TypeScript config
├── 📄 .eslintrc.js                     # ESLint config
└── 📄 cypress.config.ts                # Main Cypress config
```

> **Note:** Test reports (`allure-results/`, `allure-report/`, `cypress/screenshots`, `cypress/videos`) are generated at runtime and are not committed to the repository.

### Key Folders

| Folder | Purpose |
|--------|---------|
| `.github/workflows/` | GitHub Actions CI/CD workflows |
| `.circleci/` | CircleCI CI/CD configuration |
| `config/` | All configuration files (apps, environments) |
| `cypress/e2e/` | Traditional Cypress tests (flexible, technical) |
| `cypress/features/` | BDD Gherkin scenarios (business-readable) |
| `cypress/support/` | Reusable test utilities, pages, and helpers |
| `documentation/` | Comprehensive guides and references |

## 🧪 Testing Approaches

### Traditional Cypress Tests

```typescript
import { HomePage } from '../support/pages/webapp/HomePage';

describe('Home Page Tests', () => {
  let homePage: HomePage;

  beforeEach(() => {
    homePage = new HomePage();
    homePage.visit();
  });

  it('should navigate to home page', () => {
    homePage.verifyPageLoaded();
    cy.url().should('include', '/');
  });
});
```

### BDD Tests

```gherkin
Feature: User Navigation

  @smoke @critical
  Scenario: Navigate through main tabs
    Given the webapp is accessible
    When I click on the "Overview" tab
    Then I should be on the Overview page
    And the "Overview" tab should be active
```

### API Tests

```typescript
import { webappApiHelper } from '../support/helpers/ApiHelper';

it('should verify API endpoint', () => {
  webappApiHelper.get('/api/health').then((response) => {
    expect(response.status).to.equal(200);
  });
});
```

## 📝 Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm test` | Run default smoke tests |
| `pnpm test:all` | Run all tests |
| `pnpm test:smoke` | Run smoke tests |
| `pnpm test:regression` | Run regression tests |
| `pnpm test:webapp:ui` | Run WebApp UI tests |
| `pnpm test:webapp:api` | Run WebApp API tests |
| `pnpm test:adminapp:ui` | Run AdminApp UI tests |
| `pnpm test:bdd` | Run BDD feature tests |
| `pnpm cy:open` | Open Cypress Test Runner |
| `pnpm cy:open:bdd` | Open BDD features in runner |
| `pnpm test:chrome` | Run tests in Chrome |
| `pnpm test:firefox` | Run tests in Firefox |
| `pnpm allure:generate` | Generate Allure report |
| `pnpm allure:open` | Open Allure report |
| `pnpm lint` | Run ESLint |
| `pnpm type-check` | Run TypeScript checks |

## 🔧 Configuration

### Environment Variables

The framework uses environment variables for configuration. See `env.example` for all available options:

- **Application URLs**: Configure base URLs for each application
- **Authentication**: Set default credentials for testing
- **Test Execution**: Control parallelization, retries, timeouts
- **Browser Settings**: Headless mode, browser selection
- **Reporting**: Configure Allure and Cypress reports

### Application-Specific Configs

Each application has its own configuration file in `config/applications/`:
- `webapp.config.ts` - WebApp settings
- `adminapp.config.ts` - AdminApp settings  
- `mcp-server.config.ts` - MCP Server settings

### Environment-Specific Configs

Environment configurations in `config/environments/`:
- `dev.config.ts` - Development environment
- `staging.config.ts` - Staging environment
- `prod.config.ts` - Production environment

## 🚀 CI/CD Integration

The framework includes pre-configured CI/CD pipelines for multiple platforms:

### GitHub Actions (Recommended)

Four workflows are included in `.github/workflows/`:

1. **PR Tests** - Fast smoke tests on pull requests
2. **Main Tests** - Comprehensive tests with sharding and cross-browser testing
3. **Scheduled Tests** - Daily regression tests with automatic issue creation
4. **Dependency Updates** - Weekly security audits and automated updates

**Quick Setup:**
```bash
# Workflows are ready to use - just push to GitHub
git push origin main

# Configure secrets for environment testing (optional)
# Settings → Secrets → Actions → New repository secret
```

### CircleCI

Complete pipeline configuration in `.circleci/config.yml`:

```yaml
# Automatic parallel execution
# Stages: Setup → Lint → Test → Report
# Push to CircleCI to start pipeline
```

### Jenkins

Jenkinsfile with matrix builds:

```groovy
// Configure in Jenkins:
// New Item → Pipeline → Pipeline from SCM
// Script Path: Jenkinsfile
```

**📖 Full Guide:** [CI/CD Setup Documentation](documentation/ci-cd-setup.md)

## 📚 Documentation

Comprehensive documentation is available in the `/documentation` folder:

### 🎯 Essential Guides
- **[Configuration Guide](documentation/configuration-guide.md)** - Environment setup, application configs, environment variables
- **[Test Execution](documentation/test-execution.md)** - Running tests, debugging, understanding results
- **[BDD Testing](documentation/bdd-testing.md)** - Gherkin features, step definitions, best practices

### 🚀 Advanced Guides
- **[CI/CD Setup](documentation/ci-cd-setup.md)** - GitHub Actions, CircleCI, Jenkins pipelines
- **[Development Workflow](documentation/development-workflow.md)** - Best practices, code standards, Git workflow
- **[Troubleshooting](documentation/troubleshooting.md)** - Common issues, solutions, debugging

### 📖 Quick Reference

| I want to... | Read this |
|-------------|-----------|
| Set up the framework | [Getting Started Guide](documentation/getting-started.md) |
| Run tests | [Test Execution Guide](documentation/test-execution.md) |
| Write BDD features | [BDD Testing Guide](documentation/bdd-testing.md) |
| Set up CI/CD | [CI/CD Setup Guide](documentation/ci-cd-setup.md) |
| Debug failures | [Troubleshooting Guide](documentation/troubleshooting.md) |

## 🤝 Contributing

We welcome contributions! Whether it's:
- 🐛 Bug fixes
- ✨ New features  
- 📝 Documentation improvements
- 🧪 Test coverage enhancements

Please read our [Contributing Guide](CONTRIBUTING.md) to get started.

### Quick Contribution Steps:
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Cypress](https://www.cypress.io/)
- BDD support via [Cucumber Preprocessor](https://github.com/badeball/cypress-cucumber-preprocessor)
- Reporting by [Allure](https://docs.qameta.io/allure/)
- Inspired by enterprise testing best practices

## 📚 Additional Resources

- 📖 [Getting Started Guide](documentation/getting-started.md) - Quick setup in 10 minutes
- 🛠️ [Setup Guide](documentation/setup.md) - Adapting for your project
- 🤝 [Contributing Guide](CONTRIBUTING.md) - How to contribute
- 📂 [Full Documentation](documentation/) - Comprehensive guides
- 🐛 [Troubleshooting](documentation/troubleshooting.md) - Common issues and solutions

## 📞 Support

- 📧 **Contact**: [GitHub Issues](https://github.com/shanaka-qe/cypress-e2e-bdd-framework-starter/issues)
- 📚 **Documentation**: `/documentation/`
- 🐛 **Issues**: [GitHub Issues](https://github.com/shanaka-qe/cypress-e2e-bdd-framework-starter/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/shanaka-qe/cypress-e2e-bdd-framework-starter/discussions)

---

**Made with ❤️ for the QA Community**

*This framework is derived from a real-world enterprise E2E testing solution. Star ⭐ this repo if you find it helpful!*

*Enterprise-grade • Scalable • Maintainable • Open Source*


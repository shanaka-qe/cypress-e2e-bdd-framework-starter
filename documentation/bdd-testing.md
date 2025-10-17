# BDD Testing Guide

## Introduction to BDD

Behavior-Driven Development (BDD) uses natural language to describe application behavior, making tests readable by both technical and non-technical stakeholders.

## Cucumber Integration

This framework uses `@badeball/cypress-cucumber-preprocessor` for BDD support.

## Writing Feature Files

### Feature File Structure

```gherkin
@tag @category
Feature: Feature Name
  As a [role]
  I want [feature]
  So that [benefit]

  Background:
    Given [common setup step]

  @smoke @critical
  Scenario: Scenario Name
    Given [precondition]
    When [action]
    Then [expected result]
    And [additional assertion]
```

### Example Feature File

Location: `cypress/features/webapp/navigation.feature`

```gherkin
@webapp @navigation
Feature: Webapp Navigation
  As a user of the webapp
  I want to navigate between different sections
  So that I can access all available functionality

  Background:
    Given the webapp is accessible
    And I am on the main dashboard

  @smoke @critical
  Scenario: Navigate through main tabs
    When I click on the "Overview" tab
    Then I should be on the Overview page
    And the "Overview" tab should be active
```

## Writing Step Definitions

### Step Definition Structure

Location: `cypress/features/steps/`

```typescript
import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

Given('the webapp is accessible', () => {
  cy.visitApp('webapp');
  cy.waitForPageLoad();
});

When('I click on the {string} tab', (tabName: string) => {
  cy.get(`button:contains("${tabName}")`).click();
});

Then('I should be on the {string} page', (pageName: string) => {
  cy.url().should('include', pageName.toLowerCase());
});
```

### Parameter Types

```typescript
// String parameter
Given('I enter {string} in the search box', (searchTerm: string) => {
  cy.get('[data-testid="search"]').type(searchTerm);
});

// Number parameter
Given('I select {int} items', (count: number) => {
  for (let i = 0; i < count; i++) {
    cy.get('.item').eq(i).click();
  }
});

// Data table
Given('I have the following users:', (dataTable) => {
  dataTable.hashes().forEach(user => {
    cy.createUser(user.name, user.email);
  });
});
```

## Organizing Step Definitions

### Directory Structure

```
cypress/features/steps/
├── shared/
│   └── common-steps.ts       # Shared steps
├── webapp/
│   └── navigation-steps.ts   # WebApp-specific steps
└── adminapp/
    └── admin-steps.ts        # AdminApp-specific steps
```

### Reusable Steps

Create shared steps in `cypress/features/steps/shared/common-steps.ts`:

```typescript
// These steps can be used across all features
Given('I am logged in', () => {
  cy.loginWebapp();
});

Then('I should see a success message', () => {
  cy.contains('Success').should('be.visible');
});
```

## Tags

### Using Tags

```gherkin
@smoke @webapp @critical
Scenario: Critical smoke test
  Given the application loads
  Then I should see the homepage
```

### Running Tagged Tests

```bash
# Run all smoke tests
pnpm cypress run --env tags=@smoke

# Run regression tests
pnpm cypress run --env tags=@regression

# Combine tags (AND)
pnpm cypress run --env tags="@smoke and @webapp"

# Combine tags (OR)
pnpm cypress run --env tags="@smoke or @regression"

# Exclude tags
pnpm cypress run --env tags="@smoke and not @wip"
```

### Common Tags

| Tag | Purpose |
|-----|---------|
| `@smoke` | Critical path tests |
| `@regression` | Comprehensive tests |
| `@critical` | Must-pass tests |
| `@webapp` | WebApp feature |
| `@adminapp` | AdminApp feature |
| `@ui` | UI tests |
| `@api` | API tests |
| `@wip` | Work in progress (excluded from CI) |
| `@skip` | Temporarily disabled |

## Scenario Outlines

### Using Examples

```gherkin
Scenario Outline: Login with different credentials
  Given I am on the login page
  When I enter "<username>" and "<password>"
  Then I should see "<result>"

  Examples:
    | username | password | result |
    | admin    | admin123 | Dashboard |
    | user     | user123  | Homepage |
    | invalid  | wrong    | Error message |
```

## Hooks

### Before/After Hooks

```typescript
import { Before, After } from '@badeball/cypress-cucumber-preprocessor';

Before(() => {
  // Runs before each scenario
  cy.clearCookies();
  cy.clearLocalStorage();
});

After(function () {
  // Runs after each scenario
  if (this.currentTest?.state === 'failed') {
    cy.screenshot();
  }
});

// Tagged hooks
Before({ tags: '@database' }, () => {
  cy.task('db:seed');
});
```

## Best Practices

### 1. Write Declarative Steps

**Good:**
```gherkin
When I search for "Cypress"
Then I should see search results
```

**Bad:**
```gherkin
When I type "Cypress" in the input with id "search-input"
And I click the button with class "search-btn"
Then I should see a div with class "results"
```

### 2. Use Background for Common Setup

```gherkin
Background:
  Given I am logged in as an admin
  And I am on the dashboard
```

### 3. Keep Scenarios Focused

Each scenario should test one specific behavior.

### 4. Make Steps Reusable

Write generic steps that can be used in multiple scenarios:

```typescript
When('I click on the {string} button', (buttonName: string) => {
  cy.contains('button', buttonName).click();
});
```

### 5. Use Data Tables for Complex Data

```gherkin
Given I have the following products:
  | name    | price | stock |
  | Widget  | 10.00 | 100   |
  | Gadget  | 20.00 | 50    |
```

## Debugging BDD Tests

### 1. Run in Interactive Mode

```bash
pnpm cy:open:bdd
```

### 2. Add Debug Statements

```typescript
When('I perform complex action', () => {
  cy.log('Starting complex action');
  cy.debug();
  // test code
});
```

### 3. Check Step Definition Matching

If steps aren't matched:
- Check spelling and capitalization
- Verify step definition exists
- Check parameter types match

### 4. View Cucumber Console Output

```bash
DEBUG=cypress-cucumber-preprocessor pnpm test:bdd
```

## Allure Integration

BDD tests integrate with Allure for rich reporting:

```typescript
import { Then } from '@badeball/cypress-cucumber-preprocessor';

Then('I verify the result', () => {
  cy.allureLog('Verifying result');
  cy.get('[data-testid="result"]').should('be.visible');
});
```

## Example: Complete Feature

```gherkin
@webapp @document-management
Feature: Document Upload
  As a user
  I want to upload documents
  So that I can manage my files

  Background:
    Given I am logged in to the webapp
    And I am on the Document Hub page

  @smoke
  Scenario: Upload a single document
    When I upload a file "sample.pdf"
    Then I should see a success message
    And the document "sample.pdf" should appear in the list

  @regression
  Scenario: Upload multiple documents
    When I upload the following files:
      | filename     |
      | doc1.pdf     |
      | doc2.docx    |
      | image.png    |
    Then I should see 3 documents in the list

  @negative
  Scenario: Upload invalid file type
    When I upload a file "virus.exe"
    Then I should see an error message
    And no file should be uploaded
```

## Troubleshooting

### Steps Not Found

**Problem**: "Step implementation missing"

**Solution**: 
1. Check step definition exists in `cypress/features/steps/`
2. Verify Gherkin text matches exactly
3. Check cucumber-preprocessor configuration in `package.json`

### Feature Not Running

**Problem**: Feature file not executing

**Solution**:
1. Verify file has `.feature` extension
2. Check specPattern in `cypress.config.ts`
3. Ensure file is not in gitignore

### Parameter Mismatch

**Problem**: Parameters not matching

**Solution**:
```typescript
// Use correct parameter syntax
When('I enter {string}', (text: string) => {});  // ✅
When('I enter "(.*)"', (text: string) => {});    // ❌ wrong syntax
```


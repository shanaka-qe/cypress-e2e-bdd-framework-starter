// ***********************************************************
// This support file is processed and loaded automatically before test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.ts using ES2015 syntax:
import './commands';

// Import Allure plugin
// @ts-ignore - Allure plugin may not have types
import '@shelex/cypress-allure-plugin';

// Import ConfigManager for dynamic configuration
import { ConfigManager } from './config/ConfigManager';

// Global before hook - runs once before all tests
before(() => {
  // Initialize configuration manager
  const configManager = ConfigManager.getInstance();
  cy.log(`Environment: ${configManager.getEnvironment()}`);
  cy.log(`Base URL: ${configManager.getCurrentBaseUrl()}`);
});

// Global beforeEach hook - runs before each test
beforeEach(() => {
  // Reset any state if needed
  // cy.clearCookies();
  // cy.clearLocalStorage();
});

// Global afterEach hook - runs after each test
afterEach(function () {
  // Attach screenshots to Allure report on failure
  if (this.currentTest?.state === 'failed') {
    const screenshotName = `${this.currentTest.title} -- after each hook`;
    cy.screenshot(screenshotName);
  }
});

// Global after hook - runs once after all tests
after(() => {
  // Cleanup if needed
});

// Uncaught exception handler - prevents tests from failing on uncaught exceptions
Cypress.on('uncaught:exception', (err) => {
  // Returning false here prevents Cypress from failing the test
  // You can add custom logic to handle specific exceptions
  console.error('Uncaught exception:', err.message);
  
  // Don't fail tests on certain errors
  if (err.message.includes('ResizeObserver') || err.message.includes('Non-Error promise rejection')) {
    return false;
  }
  
  return true;
});

// Custom log for Allure reports
Cypress.Commands.add('allureLog', (message: string) => {
  cy.task('log', message);
});

// Declare custom commands for TypeScript
declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Custom command to log messages to Allure report
       * @example cy.allureLog('Test step completed')
       */
      allureLog(message: string): Chainable<void>;
    }
  }
}


/// <reference types="cypress" />

/**
 * Custom Cypress Commands
 * Reusable commands for common test operations
 */

// ***********************************************
// Navigation Commands
// ***********************************************

/**
 * Navigate to a specific application
 * @param app - Application name (webapp, adminapp, mcpServer)
 */
Cypress.Commands.add('visitApp', (app: 'webapp' | 'adminapp' | 'mcpServer') => {
  const baseUrls = {
    webapp: Cypress.env('webappBaseUrl'),
    adminapp: Cypress.env('adminappBaseUrl'),
    mcpServer: Cypress.env('mcpServerBaseUrl'),
  };

  cy.visit(baseUrls[app]);
});

/**
 * Wait for page to be fully loaded
 */
Cypress.Commands.add('waitForPageLoad', () => {
  cy.document().should('have.property', 'readyState', 'complete');
  cy.get('body').should('be.visible');
});

// ***********************************************
// Authentication Commands
// ***********************************************

/**
 * Login to webapp with credentials
 */
Cypress.Commands.add('loginWebapp', (email?: string, password?: string) => {
  const userEmail = email || Cypress.env('webappDefaultEmail');
  const userPassword = password || Cypress.env('webappDefaultPassword');

  cy.visitApp('webapp');
  cy.get('input[name="email"], input[type="email"]').type(userEmail);
  cy.get('input[name="password"], input[type="password"]').type(userPassword);
  cy.get('button[type="submit"], button:contains("Login")').click();
  cy.waitForPageLoad();
});

/**
 * Login to admin app with credentials
 */
Cypress.Commands.add('loginAdminapp', (email?: string, password?: string) => {
  const userEmail = email || Cypress.env('adminDefaultEmail');
  const userPassword = password || Cypress.env('adminDefaultPassword');

  cy.visitApp('adminapp');
  cy.get('input[name="email"], input[type="email"]').type(userEmail);
  cy.get('input[name="password"], input[type="password"]').type(userPassword);
  cy.get('button[type="submit"], button:contains("Login")').click();
  cy.waitForPageLoad();
});

/**
 * Logout from current application
 */
Cypress.Commands.add('logout', () => {
  cy.get('button:contains("Logout"), a:contains("Logout"), [data-testid="logout"]').click();
  cy.waitForPageLoad();
});

// ***********************************************
// API Commands
// ***********************************************

/**
 * Make an authenticated API request
 */
Cypress.Commands.add('apiRequest', (method: string, endpoint: string, body?: any) => {
  return cy.request({
    method,
    url: endpoint,
    body,
    failOnStatusCode: false,
  });
});

// ***********************************************
// Element Interaction Commands
// ***********************************************

/**
 * Click element with retry and visibility check
 */
Cypress.Commands.add('clickElement', (selector: string) => {
  cy.get(selector).should('be.visible').should('not.be.disabled').click({ force: false });
});

/**
 * Type into input with clear
 */
Cypress.Commands.add('typeInto', (selector: string, text: string) => {
  cy.get(selector).should('be.visible').clear().type(text);
});

/**
 * Select dropdown option
 */
Cypress.Commands.add('selectOption', (selector: string, value: string) => {
  cy.get(selector).should('be.visible').select(value);
});

// ***********************************************
// Wait and Assertion Commands
// ***********************************************

/**
 * Wait for element to be visible with custom timeout
 */
Cypress.Commands.add('waitForElement', (selector: string, timeout = 10000) => {
  cy.get(selector, { timeout }).should('be.visible');
});

/**
 * Wait for API response
 */
Cypress.Commands.add('waitForApiResponse', (alias: string, timeout = 10000) => {
  cy.wait(alias, { timeout }).its('response.statusCode').should('be.oneOf', [200, 201, 204]);
});

// ***********************************************
// Accessibility Commands
// ***********************************************

/**
 * Check for basic accessibility violations
 */
Cypress.Commands.add('checkA11y', (selector?: string) => {
  const target = selector || 'body';
  cy.get(target).should('be.visible');
  // Note: For full a11y testing, integrate cypress-axe
  // This is a placeholder for basic checks
  cy.log('Accessibility check placeholder - integrate cypress-axe for full support');
});

// ***********************************************
// Type Declarations
// ***********************************************

declare global {
  namespace Cypress {
    interface Chainable {
      // Navigation
      visitApp(app: 'webapp' | 'adminapp' | 'mcpServer'): Chainable<void>;
      waitForPageLoad(): Chainable<void>;

      // Authentication
      loginWebapp(email?: string, password?: string): Chainable<void>;
      loginAdminapp(email?: string, password?: string): Chainable<void>;
      logout(): Chainable<void>;

      // API
      apiRequest(method: string, endpoint: string, body?: any): Chainable<Response<any>>;

      // Element Interaction
      clickElement(selector: string): Chainable<void>;
      typeInto(selector: string, text: string): Chainable<void>;
      selectOption(selector: string, value: string): Chainable<void>;

      // Wait and Assertions
      waitForElement(selector: string, timeout?: number): Chainable<void>;
      waitForApiResponse(alias: string, timeout?: number): Chainable<void>;

      // Accessibility
      checkA11y(selector?: string): Chainable<void>;
    }
  }
}


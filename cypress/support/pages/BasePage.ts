/**
 * Base Page Object
 * Common methods and properties for all page objects
 */

export abstract class BasePage {
  protected url: string;

  constructor(url: string) {
    this.url = url;
  }

  /**
   * Visit the page
   */
  visit(): void {
    cy.visit(this.url);
    this.waitForPageLoad();
  }

  /**
   * Wait for page to be fully loaded
   */
  waitForPageLoad(): void {
    cy.waitForPageLoad();
  }

  /**
   * Get page title
   */
  getTitle(): Cypress.Chainable<string> {
    return cy.title();
  }

  /**
   * Get current URL
   */
  getCurrentUrl(): Cypress.Chainable<string> {
    return cy.url();
  }

  /**
   * Verify URL contains expected path
   */
  verifyUrlContains(path: string): void {
    cy.url().should('include', path);
  }

  /**
   * Click element by selector
   */
  clickElement(selector: string): void {
    cy.clickElement(selector);
  }

  /**
   * Type into input field
   */
  typeInto(selector: string, text: string): void {
    cy.typeInto(selector, text);
  }

  /**
   * Get element by selector
   */
  getElement(selector: string): Cypress.Chainable {
    return cy.get(selector);
  }

  /**
   * Wait for element to be visible
   */
  waitForElement(selector: string, timeout?: number): void {
    cy.waitForElement(selector, timeout);
  }

  /**
   * Check if element exists
   */
  elementExists(selector: string): Cypress.Chainable<boolean> {
    return cy.get('body').then(($body) => {
      return $body.find(selector).length > 0;
    });
  }

  /**
   * Check if element is visible
   */
  isElementVisible(selector: string): Cypress.Chainable<boolean> {
    return cy.get(selector).should('be.visible').then(() => true);
  }

  /**
   * Scroll to element
   */
  scrollToElement(selector: string): void {
    cy.get(selector).scrollIntoView();
  }

  /**
   * Take screenshot
   */
  takeScreenshot(name?: string): void {
    if (name) {
      cy.screenshot(name);
    } else {
      cy.screenshot();
    }
  }

  /**
   * Reload page
   */
  reload(): void {
    cy.reload();
    this.waitForPageLoad();
  }
}


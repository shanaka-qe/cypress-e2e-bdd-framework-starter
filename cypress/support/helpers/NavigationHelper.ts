/**
 * Navigation Helper
 * Utilities for navigation across applications
 */

export class NavigationHelper {
  /**
   * Navigate to a section by name
   */
  navigateToSection(sectionName: string): void {
    const sectionMap: Record<string, string> = {
      'Overview': '[data-testid="overview-tab"], button:contains("Overview"), a:contains("Overview")',
      'Document Hub': '[data-testid="document-hub-tab"], button:contains("Document Hub"), a:contains("Document Hub")',
      'Feature Generator': '[data-testid="feature-generator-tab"], button:contains("Feature Generator"), a:contains("Test Features Generator")',
      'Settings': '[data-testid="settings-tab"], button:contains("Settings"), a:contains("Settings")',
    };

    const selector = sectionMap[sectionName] || `a:contains("${sectionName}"), button:contains("${sectionName}")`;
    cy.get(selector).click();
    cy.waitForPageLoad();
  }

  /**
   * Navigate back using browser history
   */
  navigateBack(): void {
    cy.go('back');
    cy.waitForPageLoad();
  }

  /**
   * Navigate forward using browser history
   */
  navigateForward(): void {
    cy.go('forward');
    cy.waitForPageLoad();
  }

  /**
   * Reload current page
   */
  reloadPage(): void {
    cy.reload();
    cy.waitForPageLoad();
  }

  /**
   * Verify current URL matches pattern
   */
  verifyUrlMatches(pattern: string | RegExp): void {
    if (typeof pattern === 'string') {
      cy.url().should('include', pattern);
    } else {
      cy.url().should('match', pattern);
    }
  }

  /**
   * Verify page title
   */
  verifyPageTitle(expectedTitle: string): void {
    cy.title().should('include', expectedTitle);
  }

  /**
   * Wait for navigation to complete
   */
  waitForNavigation(): void {
    cy.waitForPageLoad();
  }

  /**
   * Click breadcrumb by text
   */
  clickBreadcrumb(breadcrumbText: string): void {
    cy.get('nav[aria-label="Breadcrumb"], .breadcrumb')
      .contains(breadcrumbText)
      .click();
    cy.waitForPageLoad();
  }
}

// Export singleton instance
export const navigationHelper = new NavigationHelper();


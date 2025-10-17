/**
 * Header Component
 * Reusable component for application header/navigation bar
 */

export class HeaderComponent {
  // Selectors
  private readonly selectors = {
    header: 'header, [role="banner"], .header, nav.navbar',
    logo: '[data-testid="logo"], .logo, a.logo',
    userMenu: '[data-testid="user-menu"], .user-menu, button[aria-label*="user"]',
    notifications: '[data-testid="notifications"], button[aria-label*="notification"]',
    search: '[data-testid="search"], input[placeholder*="Search"]',
    logoutButton: '[data-testid="logout"], button:contains("Logout"), a:contains("Logout")',
  };

  /**
   * Verify header is visible
   */
  verifyHeaderVisible(): void {
    cy.get(this.selectors.header).should('be.visible');
  }

  /**
   * Click logo to go home
   */
  clickLogo(): void {
    cy.get(this.selectors.logo).click();
    cy.waitForPageLoad();
  }

  /**
   * Open user menu
   */
  openUserMenu(): void {
    cy.get(this.selectors.userMenu).click();
  }

  /**
   * Click notifications
   */
  clickNotifications(): void {
    cy.get(this.selectors.notifications).click();
  }

  /**
   * Search using header search
   */
  search(searchTerm: string): void {
    cy.get(this.selectors.search).type(`${searchTerm}{enter}`);
    cy.waitForPageLoad();
  }

  /**
   * Logout using header menu
   */
  logout(): void {
    this.openUserMenu();
    cy.get(this.selectors.logoutButton).click();
    cy.waitForPageLoad();
  }

  /**
   * Verify user is logged in (user menu visible)
   */
  verifyUserLoggedIn(): void {
    cy.get(this.selectors.userMenu).should('be.visible');
  }
}

// Export singleton instance
export const headerComponent = new HeaderComponent();


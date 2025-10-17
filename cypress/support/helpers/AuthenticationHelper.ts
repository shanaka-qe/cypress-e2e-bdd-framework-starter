/**
 * Authentication Helper
 * Utilities for login, logout, and authentication-related operations
 */

export class AuthenticationHelper {
  /**
   * Login to webapp
   */
  loginWebapp(email?: string, password?: string): void {
    cy.loginWebapp(email, password);
  }

  /**
   * Login to admin app
   */
  loginAdminapp(email?: string, password?: string): void {
    cy.loginAdminapp(email, password);
  }

  /**
   * Logout from current application
   */
  logout(): void {
    cy.logout();
  }

  /**
   * Verify user is logged in
   */
  verifyLoggedIn(): void {
    cy.get('body').should('not.contain.text', 'Login');
    cy.url().should('not.include', 'login');
  }

  /**
   * Verify user is logged out
   */
  verifyLoggedOut(): void {
    cy.url().should('match', /login|signin|auth/);
  }

  /**
   * Get authentication token from local storage
   */
  getAuthToken(): Cypress.Chainable<string | null> {
    return cy.window().then((window) => {
      return window.localStorage.getItem('authToken') || window.localStorage.getItem('token');
    });
  }

  /**
   * Set authentication token in local storage
   */
  setAuthToken(token: string): void {
    cy.window().then((window) => {
      window.localStorage.setItem('authToken', token);
      window.localStorage.setItem('token', token);
    });
  }

  /**
   * Clear authentication data
   */
  clearAuthData(): void {
    cy.clearCookies();
    cy.clearLocalStorage();
  }

  /**
   * Verify authentication is required for protected route
   */
  verifyAuthRequired(protectedUrl: string): void {
    cy.clearCookies();
    cy.clearLocalStorage();
    cy.visit(protectedUrl);
    this.verifyLoggedOut();
  }
}

// Export singleton instance
export const authHelper = new AuthenticationHelper();


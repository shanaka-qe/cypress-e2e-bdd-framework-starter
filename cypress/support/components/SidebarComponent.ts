/**
 * Sidebar Component
 * Reusable component for application sidebar navigation
 */

export class SidebarComponent {
  // Selectors
  private readonly selectors = {
    sidebar: '[data-testid="sidebar"], aside, .sidebar, nav.sidebar',
    sidebarToggle: '[data-testid="sidebar-toggle"], button[aria-label*="menu"], .sidebar-toggle',
    menuItem: '[data-testid="menu-item"], .sidebar a, .sidebar button',
    collapsedClass: 'collapsed',
    expandedClass: 'expanded',
  };

  /**
   * Verify sidebar is visible
   */
  verifySidebarVisible(): void {
    cy.get(this.selectors.sidebar).should('be.visible');
  }

  /**
   * Toggle sidebar (open/close)
   */
  toggleSidebar(): void {
    cy.get(this.selectors.sidebarToggle).click();
    cy.wait(300); // Wait for animation
  }

  /**
   * Check if sidebar is collapsed
   */
  isSidebarCollapsed(): Cypress.Chainable<boolean> {
    return cy.get(this.selectors.sidebar).then(($sidebar) => {
      return $sidebar.hasClass(this.selectors.collapsedClass) || 
             $sidebar.hasClass('closed') ||
             $sidebar.attr('aria-expanded') === 'false';
    });
  }

  /**
   * Check if sidebar is expanded
   */
  isSidebarExpanded(): Cypress.Chainable<boolean> {
    return cy.get(this.selectors.sidebar).then(($sidebar) => {
      return $sidebar.hasClass(this.selectors.expandedClass) || 
             $sidebar.hasClass('open') ||
             $sidebar.attr('aria-expanded') === 'true';
    });
  }

  /**
   * Click menu item by text
   */
  clickMenuItem(menuText: string): void {
    cy.get(this.selectors.menuItem).contains(menuText).click();
    cy.waitForPageLoad();
  }

  /**
   * Verify menu item is active
   */
  verifyMenuItemActive(menuText: string): void {
    cy.get(this.selectors.menuItem)
      .contains(menuText)
      .should('have.class', /active|current|selected/);
  }

  /**
   * Get all menu items
   */
  getAllMenuItems(): Cypress.Chainable {
    return cy.get(this.selectors.menuItem);
  }
}

// Export singleton instance
export const sidebarComponent = new SidebarComponent();


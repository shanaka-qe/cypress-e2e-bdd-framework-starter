/**
 * Home Page Object - WebApp
 * Page object for the main home/dashboard page
 */

import { BasePage } from '../BasePage';

export class HomePage extends BasePage {
  // Selectors
  private readonly selectors = {
    pageTitle: 'h1, h2:first',
    overviewTab: '[data-testid="overview-tab"], button:contains("Overview"), a:contains("Overview")',
    documentHubTab: '[data-testid="document-hub-tab"], button:contains("Document Hub"), a:contains("Document Hub")',
    featureGeneratorTab: '[data-testid="feature-generator-tab"], button:contains("Feature Generator"), a:contains("Test Features Generator")',
    settingsTab: '[data-testid="settings-tab"], button:contains("Settings"), a:contains("Settings")',
    sidebarToggle: '[data-testid="sidebar-toggle"], button[aria-label*="menu"]',
    mainContent: 'main, [role="main"], .main-content',
  };

  constructor() {
    super('/'); // Home page URL
  }

  /**
   * Verify home page is loaded
   */
  verifyPageLoaded(): void {
    this.waitForElement(this.selectors.pageTitle);
    cy.url().should('match', /\/$|\/overview|\/dashboard/);
  }

  /**
   * Click Overview tab
   */
  clickOverviewTab(): void {
    this.clickElement(this.selectors.overviewTab);
    this.waitForPageLoad();
  }

  /**
   * Click Document Hub tab
   */
  clickDocumentHubTab(): void {
    this.clickElement(this.selectors.documentHubTab);
    this.waitForPageLoad();
  }

  /**
   * Click Feature Generator tab
   */
  clickFeatureGeneratorTab(): void {
    this.clickElement(this.selectors.featureGeneratorTab);
    this.waitForPageLoad();
  }

  /**
   * Click Settings tab
   */
  clickSettingsTab(): void {
    this.clickElement(this.selectors.settingsTab);
    this.waitForPageLoad();
  }

  /**
   * Toggle sidebar
   */
  toggleSidebar(): void {
    this.clickElement(this.selectors.sidebarToggle);
  }

  /**
   * Verify tab is active
   */
  verifyTabIsActive(tabName: string): void {
    const tabSelector = this.getTabSelector(tabName);
    cy.get(tabSelector).should('have.class', /active|selected|current/);
  }

  /**
   * Get tab selector by name
   */
  private getTabSelector(tabName: string): string {
    switch (tabName.toLowerCase()) {
      case 'overview':
        return this.selectors.overviewTab;
      case 'document hub':
        return this.selectors.documentHubTab;
      case 'feature generator':
      case 'test features generator':
        return this.selectors.featureGeneratorTab;
      case 'settings':
        return this.selectors.settingsTab;
      default:
        return `button:contains("${tabName}"), a:contains("${tabName}")`;
    }
  }

  /**
   * Navigate to specific tab by name
   */
  navigateToTab(tabName: string): void {
    const tabSelector = this.getTabSelector(tabName);
    this.clickElement(tabSelector);
    this.waitForPageLoad();
  }
}


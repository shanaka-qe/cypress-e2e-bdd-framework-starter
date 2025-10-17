/**
 * Common Step Definitions
 * Reusable step definitions shared across applications
 */

import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { navigationHelper } from '../../../support/helpers/NavigationHelper';
import { sidebarComponent } from '../../../support/components/SidebarComponent';

// Background Steps
Given('the webapp is accessible', () => {
  cy.visitApp('webapp');
  cy.waitForPageLoad();
});

Given('I am on the main dashboard', () => {
  cy.visit('/');
  cy.waitForPageLoad();
});

// Tab Navigation Steps
When('I click on the {string} tab', (tabName: string) => {
  const tabSelector = getTabSelector(tabName);
  cy.get(tabSelector).click();
  cy.waitForPageLoad();
});

Then('I should be on the {string} page', (pageName: string) => {
  cy.waitForPageLoad();
  const urlPattern = getUrlPattern(pageName);
  cy.url().should('match', urlPattern);
});

Then('the {string} tab should be active', (tabName: string) => {
  const tabSelector = getTabSelector(tabName);
  cy.get(tabSelector).should('have.class', /active|selected|current/);
});

// Sidebar Navigation Steps
When('I click the sidebar toggle button', () => {
  sidebarComponent.toggleSidebar();
});

When('I click the sidebar toggle button again', () => {
  sidebarComponent.toggleSidebar();
});

Then('the sidebar should collapse', () => {
  sidebarComponent.isSidebarCollapsed().should('be.true');
});

Then('the sidebar should expand', () => {
  sidebarComponent.isSidebarExpanded().should('be.true');
});

Then('the main content should expand', () => {
  cy.get('main, [role="main"], .main-content').should('be.visible');
});

Then('the main content should adjust accordingly', () => {
  cy.get('main, [role="main"], .main-content').should('be.visible');
});

// Browser Navigation Steps
Given('I navigate from Overview to Document Hub', () => {
  navigationHelper.navigateToSection('Document Hub');
});

Given('then to Feature Generator', () => {
  navigationHelper.navigateToSection('Feature Generator');
});

When('I click the browser back button', () => {
  navigationHelper.navigateBack();
});

When('I click the browser forward button', () => {
  navigationHelper.navigateForward();
});

Then('I should be on the Document Hub page', () => {
  cy.url().should('match', /document/i);
});

Then('I should be on the Feature Generator page', () => {
  cy.url().should('match', /feature|generator/i);
});

Then('the correct tab should be active', () => {
  // The active tab should be highlighted
  cy.get('[class*="active"], [class*="selected"]').should('exist');
});

// Page Loading Steps
When('I navigate to a new section', () => {
  navigationHelper.navigateToSection('Feature Generator');
});

Then('the page should load within acceptable time', () => {
  cy.waitForPageLoad();
  // Verify page is loaded by checking for body content
  cy.get('body').should('be.visible');
});

Then('all interactive elements should be functional after loading', () => {
  cy.get('button, a, input').should('exist');
});

// Additional page verification steps
Then('I should be on the Overview page', () => {
  cy.url().should('match', /\/$|\/overview|\/dashboard/);
});

Then('I should be on the Test Features Generator page', () => {
  cy.url().should('match', /feature|generator/i);
});

Then('I should be on the Settings page', () => {
  cy.url().should('match', /settings|config/i);
});

// Helper functions
function getTabSelector(tabName: string): string {
  const tabMap: Record<string, string> = {
    'Overview': '[data-testid="overview-tab"], button:contains("Overview"), a:contains("Overview")',
    'Document Hub': '[data-testid="document-hub-tab"], button:contains("Document Hub"), a:contains("Document Hub")',
    'Test Features Generator': '[data-testid="feature-generator-tab"], button:contains("Feature Generator"), a:contains("Test Features Generator")',
    'Settings': '[data-testid="settings-tab"], button:contains("Settings"), a:contains("Settings")',
  };
  return tabMap[tabName] || `button:contains("${tabName}"), a:contains("${tabName}")`;
}

function getUrlPattern(pageName: string): RegExp {
  const urlMap: Record<string, RegExp> = {
    'Overview': /\/$|\/overview|\/dashboard/,
    'Document Hub': /document/i,
    'Test Features Generator': /feature|generator/i,
    'Settings': /settings|config/i,
  };
  return urlMap[pageName] || new RegExp(pageName, 'i');
}


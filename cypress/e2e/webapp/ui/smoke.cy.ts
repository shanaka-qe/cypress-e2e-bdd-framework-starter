/**
 * WebApp Smoke Tests
 * Critical path tests to verify basic functionality
 */

import { HomePage } from '../../../support/pages/webapp/HomePage';
import { headerComponent } from '../../../support/components/HeaderComponent';

describe('WebApp Smoke Tests', () => {
  let homePage: HomePage;

  beforeEach(() => {
    homePage = new HomePage();
    homePage.visit();
  });

  it('should load the home page successfully', () => {
    // Verify page is loaded
    homePage.verifyPageLoaded();
    
    // Verify header is visible
    headerComponent.verifyHeaderVisible();
    
    // Take screenshot for Allure report
    cy.screenshot('home-page-loaded');
  });

  it('should navigate through main tabs', () => {
    // Click Overview tab
    homePage.clickOverviewTab();
    homePage.verifyUrlContains('/');
    
    // Click Document Hub tab
    homePage.clickDocumentHubTab();
    homePage.verifyUrlContains('document');
    
    // Click Feature Generator tab
    homePage.clickFeatureGeneratorTab();
    cy.url().should('match', /feature|generator/i);
    
    // Click Settings tab
    homePage.clickSettingsTab();
    cy.url().should('match', /settings|config/i);
  });

  it('should toggle sidebar', () => {
    // Toggle sidebar to collapse
    homePage.toggleSidebar();
    cy.wait(300); // Wait for animation
    
    // Toggle sidebar to expand
    homePage.toggleSidebar();
    cy.wait(300); // Wait for animation
    
    // Verify sidebar is functional
    cy.get('[data-testid="sidebar"], aside, .sidebar').should('be.visible');
  });

  it('should verify all critical UI elements are present', () => {
    // Verify main navigation elements
    cy.get('header, [role="banner"]').should('be.visible');
    cy.get('main, [role="main"]').should('be.visible');
    
    // Verify navigation tabs
    const tabs = ['Overview', 'Document Hub', 'Settings'];
    tabs.forEach(tab => {
      cy.contains(tab).should('be.visible');
    });
  });
});


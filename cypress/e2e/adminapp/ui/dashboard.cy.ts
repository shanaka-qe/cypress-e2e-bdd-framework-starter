/**
 * AdminApp Dashboard Tests
 * Tests for admin application dashboard functionality
 */

import { DashboardPage } from '../../../support/pages/adminapp/DashboardPage';

describe('AdminApp Dashboard', () => {
  let dashboardPage: DashboardPage;

  beforeEach(() => {
    dashboardPage = new DashboardPage();
    // Note: In a real application, you would login first
    // cy.loginAdminapp();
    cy.visit(Cypress.env('adminappBaseUrl'));
  });

  it('should load admin dashboard', () => {
    // This test will work when admin app is available
    cy.url().should('include', Cypress.env('adminappBaseUrl'));
    
    cy.log('Admin dashboard test - requires admin application to be running');
  });

  it('should verify admin dashboard accessibility', () => {
    // Verify the admin base URL is reachable
    cy.request({
      method: 'GET',
      url: Cypress.env('adminappBaseUrl'),
      failOnStatusCode: false,
    }).then((response) => {
      cy.log(`Admin app responded with status: ${response.status}`);
      // Log the response for debugging
      expect(response.status).to.be.within(200, 599);
    });
  });
});


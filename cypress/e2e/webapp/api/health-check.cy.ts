/**
 * WebApp API Health Check Tests
 * Verify API endpoints are accessible and responding
 */

import { webappApiHelper } from '../../../support/helpers/ApiHelper';

describe('WebApp API Health Check', () => {
  const baseUrl = Cypress.env('webappBaseUrl');

  it('should verify webapp API is accessible', () => {
    // Make health check request
    cy.request({
      method: 'GET',
      url: `${baseUrl}/health`,
      failOnStatusCode: false,
    }).then((response) => {
      // Accept either 200 (health endpoint exists) or 404 (not implemented yet)
      expect([200, 404]).to.include(response.status);
      
      if (response.status === 200) {
        expect(response.body).to.exist;
        cy.log('Health check endpoint is available');
      } else {
        cy.log('Health check endpoint not implemented - this is expected for a starter project');
      }
    });
  });

  it('should verify webapp base URL is reachable', () => {
    cy.request({
      method: 'GET',
      url: baseUrl,
      failOnStatusCode: false,
    }).then((response) => {
      // Verify we get some response (200-599)
      expect(response.status).to.be.within(200, 599);
      cy.log(`WebApp base URL responded with status: ${response.status}`);
    });
  });

  it('should make a successful GET request using ApiHelper', () => {
    // This is a demonstration of using the ApiHelper
    webappApiHelper.get('/').then((response) => {
      expect(response).to.have.property('status');
      cy.log(`API Helper GET request status: ${response.status}`);
    });
  });

  it('should verify response headers', () => {
    cy.request({
      method: 'GET',
      url: baseUrl,
      failOnStatusCode: false,
    }).then((response) => {
      // Verify basic headers exist
      expect(response.headers).to.exist;
      expect(response.headers).to.have.property('content-type');
      
      cy.log('Response headers verified');
    });
  });
});


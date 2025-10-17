/**
 * API Helper
 * Utilities for API testing and interactions
 */

export class ApiHelper {
  private baseUrl: string;

  constructor(baseUrl?: string) {
    this.baseUrl = baseUrl || Cypress.env('webappBaseUrl');
  }

  /**
   * Make GET request
   */
  get(endpoint: string, options?: Partial<Cypress.RequestOptions>): Cypress.Chainable<Cypress.Response<any>> {
    return cy.request({
      method: 'GET',
      url: `${this.baseUrl}${endpoint}`,
      failOnStatusCode: false,
      ...options,
    });
  }

  /**
   * Make POST request
   */
  post(endpoint: string, body?: any, options?: Partial<Cypress.RequestOptions>): Cypress.Chainable<Cypress.Response<any>> {
    return cy.request({
      method: 'POST',
      url: `${this.baseUrl}${endpoint}`,
      body,
      failOnStatusCode: false,
      ...options,
    });
  }

  /**
   * Make PUT request
   */
  put(endpoint: string, body?: any, options?: Partial<Cypress.RequestOptions>): Cypress.Chainable<Cypress.Response<any>> {
    return cy.request({
      method: 'PUT',
      url: `${this.baseUrl}${endpoint}`,
      body,
      failOnStatusCode: false,
      ...options,
    });
  }

  /**
   * Make PATCH request
   */
  patch(endpoint: string, body?: any, options?: Partial<Cypress.RequestOptions>): Cypress.Chainable<Cypress.Response<any>> {
    return cy.request({
      method: 'PATCH',
      url: `${this.baseUrl}${endpoint}`,
      body,
      failOnStatusCode: false,
      ...options,
    });
  }

  /**
   * Make DELETE request
   */
  delete(endpoint: string, options?: Partial<Cypress.RequestOptions>): Cypress.Chainable<Cypress.Response<any>> {
    return cy.request({
      method: 'DELETE',
      url: `${this.baseUrl}${endpoint}`,
      failOnStatusCode: false,
      ...options,
    });
  }

  /**
   * Verify response status
   */
  verifyStatus(response: Cypress.Response<any>, expectedStatus: number): void {
    expect(response.status).to.eq(expectedStatus);
  }

  /**
   * Verify response body contains property
   */
  verifyBodyContains(response: Cypress.Response<any>, property: string): void {
    expect(response.body).to.have.property(property);
  }

  /**
   * Set authorization header
   */
  setAuthHeader(token: string): Record<string, string> {
    return {
      Authorization: `Bearer ${token}`,
    };
  }

  /**
   * Health check endpoint
   */
  healthCheck(): Cypress.Chainable<Cypress.Response<any>> {
    return this.get('/health');
  }
}

// Export singleton instances for different apps
export const webappApiHelper = new ApiHelper(Cypress.env('webappBaseUrl'));
export const adminappApiHelper = new ApiHelper(Cypress.env('adminappBaseUrl'));
export const mcpServerApiHelper = new ApiHelper(Cypress.env('mcpServerBaseUrl'));


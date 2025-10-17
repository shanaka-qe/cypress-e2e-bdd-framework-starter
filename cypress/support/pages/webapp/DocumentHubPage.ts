/**
 * Document Hub Page Object - WebApp
 * Page object for document management features
 */

import { BasePage } from '../BasePage';

export class DocumentHubPage extends BasePage {
  // Selectors
  private readonly selectors = {
    pageTitle: 'h1:contains("Document Hub"), h2:contains("Upload & Manage Documents")',
    uploadButton: '[data-testid="upload-button"], button:contains("Upload"), input[type="file"]',
    documentList: '[data-testid="document-list"], .document-list, ul.documents',
    documentItem: '[data-testid="document-item"], .document-item',
    searchInput: '[data-testid="search-documents"], input[placeholder*="Search"]',
    filterDropdown: '[data-testid="filter-dropdown"], select[name="filter"]',
  };

  constructor() {
    super('/document-hub'); // Document Hub URL
  }

  /**
   * Verify Document Hub page is loaded
   */
  verifyPageLoaded(): void {
    this.waitForElement(this.selectors.pageTitle);
    cy.url().should('include', 'document');
  }

  /**
   * Upload a document
   */
  uploadDocument(filePath: string): void {
    cy.get(this.selectors.uploadButton).attachFile(filePath);
    this.waitForPageLoad();
  }

  /**
   * Search for documents
   */
  searchDocuments(searchTerm: string): void {
    this.typeInto(this.selectors.searchInput, searchTerm);
    cy.wait(500); // Wait for search results
  }

  /**
   * Get document count
   */
  getDocumentCount(): Cypress.Chainable<number> {
    return cy.get(this.selectors.documentItem).its('length');
  }

  /**
   * Click on first document
   */
  clickFirstDocument(): void {
    cy.get(this.selectors.documentItem).first().click();
    this.waitForPageLoad();
  }

  /**
   * Verify document exists by name
   */
  verifyDocumentExists(documentName: string): void {
    cy.get(this.selectors.documentList).should('contain.text', documentName);
  }
}


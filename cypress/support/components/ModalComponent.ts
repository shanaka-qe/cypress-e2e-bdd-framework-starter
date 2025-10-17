/**
 * Modal Component
 * Reusable component for modal/dialog interactions
 */

export class ModalComponent {
  // Selectors
  private readonly selectors = {
    modal: '[role="dialog"], .modal, [data-testid="modal"]',
    modalBackdrop: '.modal-backdrop, [data-testid="modal-backdrop"]',
    modalTitle: '[data-testid="modal-title"], .modal-title, h2, h3',
    modalBody: '[data-testid="modal-body"], .modal-body',
    modalFooter: '[data-testid="modal-footer"], .modal-footer',
    closeButton: '[data-testid="modal-close"], button[aria-label*="close"], .close, .modal-close',
    confirmButton: '[data-testid="confirm"], button:contains("Confirm"), button:contains("OK"), button:contains("Yes")',
    cancelButton: '[data-testid="cancel"], button:contains("Cancel"), button:contains("No")',
  };

  /**
   * Verify modal is visible
   */
  verifyModalVisible(): void {
    cy.get(this.selectors.modal).should('be.visible');
  }

  /**
   * Verify modal is not visible
   */
  verifyModalNotVisible(): void {
    cy.get(this.selectors.modal).should('not.exist');
  }

  /**
   * Get modal title
   */
  getModalTitle(): Cypress.Chainable<string> {
    return cy.get(this.selectors.modal)
      .find(this.selectors.modalTitle)
      .invoke('text');
  }

  /**
   * Verify modal title
   */
  verifyModalTitle(expectedTitle: string): void {
    cy.get(this.selectors.modal)
      .find(this.selectors.modalTitle)
      .should('contain.text', expectedTitle);
  }

  /**
   * Get modal body text
   */
  getModalBody(): Cypress.Chainable<string> {
    return cy.get(this.selectors.modal)
      .find(this.selectors.modalBody)
      .invoke('text');
  }

  /**
   * Close modal using close button
   */
  closeModal(): void {
    cy.get(this.selectors.modal)
      .find(this.selectors.closeButton)
      .click();
    this.verifyModalNotVisible();
  }

  /**
   * Confirm action in modal
   */
  confirmModal(): void {
    cy.get(this.selectors.modal)
      .find(this.selectors.confirmButton)
      .click();
    cy.wait(300); // Wait for modal to close
  }

  /**
   * Cancel action in modal
   */
  cancelModal(): void {
    cy.get(this.selectors.modal)
      .find(this.selectors.cancelButton)
      .click();
    this.verifyModalNotVisible();
  }

  /**
   * Close modal by clicking backdrop
   */
  closeByBackdrop(): void {
    cy.get(this.selectors.modalBackdrop).click({ force: true });
    this.verifyModalNotVisible();
  }

  /**
   * Type into modal input
   */
  typeInModalInput(inputSelector: string, text: string): void {
    cy.get(this.selectors.modal)
      .find(inputSelector)
      .clear()
      .type(text);
  }
}

// Export singleton instance
export const modalComponent = new ModalComponent();


/**
 * Dashboard Page Object - AdminApp
 * Page object for the admin dashboard
 */

import { BasePage } from '../BasePage';

export class DashboardPage extends BasePage {
  // Selectors
  private readonly selectors = {
    pageTitle: 'h1:contains("Dashboard"), h2:contains("Admin Dashboard")',
    userManagementLink: '[data-testid="user-management"], a:contains("Users"), button:contains("User Management")',
    systemMonitoringLink: '[data-testid="system-monitoring"], a:contains("Monitoring"), button:contains("System Monitoring")',
    logsLink: '[data-testid="logs"], a:contains("Logs"), button:contains("Log Management")',
    statsWidget: '[data-testid="stats-widget"], .stats, .widget',
    notificationBell: '[data-testid="notifications"], button[aria-label*="notification"]',
  };

  constructor() {
    super('/admin/dashboard'); // Admin dashboard URL
  }

  /**
   * Verify admin dashboard is loaded
   */
  verifyPageLoaded(): void {
    this.waitForElement(this.selectors.pageTitle);
    cy.url().should('include', 'admin');
  }

  /**
   * Navigate to User Management
   */
  navigateToUserManagement(): void {
    this.clickElement(this.selectors.userManagementLink);
    this.waitForPageLoad();
  }

  /**
   * Navigate to System Monitoring
   */
  navigateToSystemMonitoring(): void {
    this.clickElement(this.selectors.systemMonitoringLink);
    this.waitForPageLoad();
  }

  /**
   * Navigate to Logs
   */
  navigateToLogs(): void {
    this.clickElement(this.selectors.logsLink);
    this.waitForPageLoad();
  }

  /**
   * Verify stats widgets are visible
   */
  verifyStatsVisible(): void {
    cy.get(this.selectors.statsWidget).should('be.visible');
  }

  /**
   * Click notifications
   */
  clickNotifications(): void {
    this.clickElement(this.selectors.notificationBell);
  }
}


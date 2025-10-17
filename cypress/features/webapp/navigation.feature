@webapp @navigation
Feature: Webapp Navigation
  As a user of the webapp
  I want to navigate between different sections
  So that I can access all available functionality

  Background:
    Given the webapp is accessible
    And I am on the main dashboard

  @smoke @critical
  Scenario: Navigate through main tabs
    When I click on the "Overview" tab
    Then I should be on the Overview page
    And the "Overview" tab should be active
    When I click on the "Document Hub" tab
    Then I should be on the Document Hub page
    And the "Document Hub" tab should be active
    When I click on the "Test Features Generator" tab
    Then I should be on the Test Features Generator page
    And the "Test Features Generator" tab should be active
    When I click on the "Settings" tab
    Then I should be on the Settings page
    And the "Settings" tab should be active

  @smoke
  Scenario: Sidebar navigation functionality
    When I click the sidebar toggle button
    Then the sidebar should collapse
    And the main content should expand
    When I click the sidebar toggle button again
    Then the sidebar should expand
    And the main content should adjust accordingly

  @regression
  Scenario: Browser back and forward navigation
    Given I navigate from Overview to Document Hub
    And then to Feature Generator
    When I click the browser back button
    Then I should be on the Document Hub page
    When I click the browser forward button
    Then I should be on the Feature Generator page
    And the correct tab should be active

  @smoke
  Scenario: Page loading states
    When I navigate to a new section
    Then the page should load within acceptable time
    And all interactive elements should be functional after loading


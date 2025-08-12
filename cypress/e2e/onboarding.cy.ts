
describe('User Onboarding Flow', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('completes the onboarding process', () => {
    // Test login flow
    cy.get('[data-cy="login-button"]').should('be.visible');
    cy.get('[data-cy="login-button"]').click();

    // Mock authentication (in real scenario, this would go through OAuth)
    cy.url().should('include', '/dashboard');

    // Test dashboard elements
    cy.get('[data-cy="welcome-message"]').should('be.visible');
    cy.get('[data-cy="stats-cards"]').should('be.visible');
    cy.get('[data-cy="quick-actions"]').should('be.visible');
  });

  it('navigates through main sections', () => {
    // Assuming user is already authenticated
    cy.visit('/dashboard');

    // Test navigation
    cy.get('[data-cy="nav-compose"]').click();
    cy.url().should('include', '/compose');

    cy.get('[data-cy="nav-analytics"]').click();
    cy.url().should('include', '/analytics');

    cy.get('[data-cy="nav-schedule"]').click();
    cy.url().should('include', '/schedule');

    cy.get('[data-cy="nav-accounts"]').click();
    cy.url().should('include', '/accounts');
  });
});

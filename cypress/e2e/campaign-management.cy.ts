
describe('Campaign Management', () => {
  beforeEach(() => {
    // Mock user authentication
    cy.visit('/compose');
  });

  it('creates and schedules a new post', () => {
    // Test post composition
    cy.get('[data-cy="post-content"]').type('Test post content for automation');
    
    // Test platform selection
    cy.get('[data-cy="platform-facebook"]').check();
    cy.get('[data-cy="platform-twitter"]').check();

    // Test scheduling
    cy.get('[data-cy="schedule-toggle"]').click();
    cy.get('[data-cy="schedule-date"]').type('2024-12-31');
    cy.get('[data-cy="schedule-time"]').type('14:30');

    // Test AI enhancement
    cy.get('[data-cy="ai-enhance-button"]').click();
    cy.get('[data-cy="ai-suggestion"]').should('be.visible');
    cy.get('[data-cy="apply-ai-suggestion"]').click();

    // Submit post
    cy.get('[data-cy="schedule-post-button"]').click();
    cy.get('[data-cy="success-message"]').should('contain', 'Post scheduled successfully');
  });

  it('manages social media accounts', () => {
    cy.visit('/accounts');

    // Test account connection
    cy.get('[data-cy="connect-account-button"]').click();
    cy.get('[data-cy="platform-select"]').select('instagram');
    
    // Mock the OAuth flow (in real scenario this would redirect)
    cy.get('[data-cy="mock-connect"]').click();
    cy.get('[data-cy="account-connected"]').should('be.visible');

    // Test account management
    cy.get('[data-cy="account-settings"]').first().click();
    cy.get('[data-cy="account-status-toggle"]').click();
    cy.get('[data-cy="save-settings"]').click();
  });
});

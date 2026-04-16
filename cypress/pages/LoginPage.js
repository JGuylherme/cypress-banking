class LoginPage {
  visit() {
    cy.visit('/');
  }

  getUsernameInput() {
    return cy.get('#username');
  }

  getPasswordInput() {
    return cy.get('#password');
  }

  getLoginButton() {
    return cy.get('[data-testid="login-button"]');
  }

  getTogglePasswordButton() {
    return cy.get('[data-testid="toggle-password-btn"]');
  }

  getPageTitle() {
    return cy.get('[data-testid="page-title"]');
  }

  getLoginAlert() {
    return cy.get('[data-testid="login-alert"]');
  }

  fillUsername(username) {
    this.getUsernameInput().type(username);
  }

  fillPassword(password) {
    this.getPasswordInput().type(password);
  }

  clickLoginButton() {
    this.getLoginButton().click();
  }

  togglePasswordVisibility() {
    this.getTogglePasswordButton().click();
  }

  getViewerBadge() {
    return cy.get('[data-testid="viewer-badge"]');
  }

  getRoleIndicator() {
    return cy.get('[data-testid="role-indicator"]');
  }

  getAddAccountButton() {
    return cy.get('[data-testid="add-account-button"]');
  }

  getClearButton() {
    return cy.get('[data-testid="clear-button"]');
  }

  getUsernameError() {
    return cy.get('[data-testid="username-error"]');
  }

  getPasswordError() {
    return cy.get('[data-testid="password-error"]');
  }

  getLogoutButton() {
    return cy.get('[data-testid="logout-button"]');
  }
}

export default new LoginPage();
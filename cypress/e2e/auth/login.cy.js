import LoginPage from '../../pages/LoginPage';

describe('Login Page Test Cases', () => {
  beforeEach(() => {
    LoginPage.visit();
  });

  it('TC-LOGIN-01: Successful login with admin credentials', () => {
    cy.url().should('include', '/bank');
    LoginPage.fillUsername('admin');
    LoginPage.fillPassword('admin123');
    LoginPage.clickLoginButton();
    cy.url().should('include', '/bank/dashboard');
    LoginPage.getPageTitle().should('contain', 'Dashboard');
  });

  it('TC-LOGIN-02: Failed login shows error alert for invalid credentials', () => {
    cy.url().should('include', '/bank');
    LoginPage.fillUsername('wrong');
    LoginPage.fillPassword('wrong123');
    LoginPage.clickLoginButton();
    LoginPage.getLoginAlert().should('be.visible');
    LoginPage.getLoginAlert().should('contain', 'Invalid username or password');
    cy.url().should('include', '/bank').and('not.include', '/dashboard');
  });

  it('TC-LOGIN-03: Toggle password visibility hides and reveals password text', () => {
    cy.url().should('include', '/bank');
    LoginPage.fillPassword('admin123');
    LoginPage.getPasswordInput().should('have.attr', 'type', 'password');
    LoginPage.togglePasswordVisibility();
    LoginPage.getPasswordInput().should('have.attr', 'type', 'text');
    LoginPage.togglePasswordVisibility();
    LoginPage.getPasswordInput().should('have.attr', 'type', 'password');
  });

  it('TC-LOGIN-04: Pressing Enter in the password field submits the login form', () => {
    cy.url().should('include', '/bank');
    LoginPage.fillUsername('admin');
    LoginPage.fillPassword('admin123');
    LoginPage.getPasswordInput().type('{enter}');
    cy.url().should('include', '/bank/dashboard');
  });

  it('TC-LOGIN-05: Read-only viewer login grants restricted access', () => {
    cy.url().should('include', '/bank');
    LoginPage.fillUsername('viewer');
    LoginPage.fillPassword('viewer123');
    LoginPage.clickLoginButton();
    cy.url().should('include', '/bank/dashboard');
    LoginPage.getViewerBadge().should('be.visible');
    LoginPage.getViewerBadge().should('contain', 'Read-only');
    LoginPage.getRoleIndicator().should('contain', 'Read-only Viewer');
    cy.visit('/accounts');
    LoginPage.getAddAccountButton().should('not.exist');
  });

  it('TC-LOGIN-06: Clear button clears login form fields', () => {
    cy.url().should('include', '/bank');
    LoginPage.fillUsername('admin');
    LoginPage.fillPassword('admin123');
    LoginPage.getUsernameInput().should('have.value', 'admin');
    LoginPage.getPasswordInput().should('have.value', 'admin123');
    LoginPage.getClearButton().click();
    LoginPage.getUsernameInput().should('have.value', '');
    LoginPage.getPasswordInput().should('have.value', '');
  });

  it('TC-LOGIN-07: Empty username field - Submit with empty username', () => {
    cy.url().should('include', '/bank');
    LoginPage.fillPassword('admin123');
    LoginPage.clickLoginButton();
    LoginPage.getUsernameError().should('be.visible');
    LoginPage.getUsernameError().should('contain', 'Username is required');
    cy.url().should('include', '/bank').and('not.include', '/dashboard');
  });

  it('TC-LOGIN-08: Empty password field - Submit with empty password', () => {
    cy.url().should('include', '/bank');
    LoginPage.fillUsername('admin');
    LoginPage.clickLoginButton();
    LoginPage.getPasswordError().should('be.visible');
    LoginPage.getPasswordError().should('contain', 'Password is required');
    cy.url().should('include', '/bank').and('not.include', '/dashboard');
  });

  it('TC-LOGIN-09: Both fields empty - Submit form with no input', () => {
    cy.url().should('include', '/bank');
    LoginPage.clickLoginButton();
    LoginPage.getUsernameError().should('be.visible');
    LoginPage.getPasswordError().should('be.visible');
    LoginPage.getUsernameError().should('contain', 'Username is required');
    LoginPage.getPasswordError().should('contain', 'Password is required');
    cy.url().should('include', '/bank').and('not.include', '/dashboard');
  });


  it('TC-LOGIN-10: Logout functionality - Verify logout returns to login page', () => {
    cy.url().should('include', '/bank');
    LoginPage.fillUsername('admin');
    LoginPage.fillPassword('admin123');
    LoginPage.clickLoginButton();
    cy.url().should('include', '/bank/dashboard');
    LoginPage.getLogoutButton().click();
    cy.url().should('include', '/bank');
    cy.url().should('not.include', '/dashboard');
  });
});
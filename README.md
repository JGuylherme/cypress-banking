# Cypress Automation - QA Playground Bank Demo

## Description

End-to-end test automation project for the QA Playground Bank Demo application using Cypress and the Page Object Model (POM) pattern.

## Requirements

- Node.js (v16 or higher)
- npm

## Installation

```
npm install
npx cypress install
```

## Run Tests

```npx cypress run```

### Run Tests with UI (Interactive Mode)

```npx cypress open```

### Run Specific Test File

```npx cypress run --spec "cypress/e2e/auth/login.cy.js"```

### Run Tests in Headed Mode

```npx cypress run --headed```

## Project Structure

cypress/e2e/auth/          Test specifications  
cypress/pages/             Page Object Models  
cypress/fixtures/          Test data  
cypress/support/           Custom commands and support files  
cypress.config.js          Cypress configuration

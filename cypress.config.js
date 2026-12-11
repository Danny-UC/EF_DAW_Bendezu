module.exports = {
  // Cypress 15 recomienda `expose` para configuración pública y desactiva `env`.
  allowCypressEnv: false,
  expose: {
    apiUrl: 'http://localhost:3001',
  },
  e2e: {
    baseUrl: 'http://localhost:5173',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    video: false,
    screenshotOnRunFailure: true,
    viewportWidth: 1440,
    viewportHeight: 900,
    defaultCommandTimeout: 10000,
    requestTimeout: 15000,
  },
};

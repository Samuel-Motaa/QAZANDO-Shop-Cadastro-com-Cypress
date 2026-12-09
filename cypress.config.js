const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    // URL base do QAZANDO Shop — todos os cy.visit('/') usam essa base
    baseUrl: 'https://www.automationpratice.com.br',
    viewportWidth: 1280,
    viewportHeight: 800,
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 60000,
    video: false,
    screenshotOnRunFailure: true,
    setupNodeEvents(on, config) {},
  },
})

const { defineConfig } = require('cypress')
require('dotenv').config()

module.exports = defineConfig({
  e2e: {
    specPattern: [
      'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
      'cypress/api/**/*.cy.{js,ts}',
      'cypress/integration/**/*.spec.{js,ts}'
    ],
    excludeSpecPattern: [
      '**/__snapshots__/*',
      '**/__image_snapshots__/*'
    ],
    supportFile: 'cypress/support/e2e.js',
    baseUrl: process.env.CYPRESS_BASE_URL || 'https://api.hml.nossafintech.com.br',
    retries: { runMode: 2, openMode: 0 },
    setupNodeEvents(on, config) {
      try {
        const legacy = require('./cypress/plugins/legacy-index')
        if (typeof legacy === 'function') {
          const maybe = legacy(on, config)
          return maybe || config
        }
      } catch (e) {}
      return config
    }
  },
    env: {
        login: process.env.APISUPERSIMPLES_USER,
        password: process.env.APISUPERSIMPLES_PASSWORD,
        swaggerUrl: process.env.SWAGGER_URL || 'https://api.nossafintech.com.br/swagger/v1/swagger.json'
    },
    video: true
})

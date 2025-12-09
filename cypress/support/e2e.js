// ***********************************************************
// This example support/index.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands'
import './apiAgreementCommands'
import './apiMarginCommands'
import './apiAddressCommands'
import './apiQICommands'
import './apiCelcoinCommands'
import './apiFGTSCommands'
import './apiINSSCommands'
import './apiPortabilidadeCommands'
import './apiGeneralCommands'
import './apiRegressivoCommands'
import './databaseCommands'
import './appInsightsCommands'
import '@bahmutov/cy-api/support'

// Alternatively you can use CommonJS syntax:
// require('./commands')


// Helper API sem plugin
Cypress.Commands.add('api', (options) => {
  const defaults = {
    failOnStatusCode: false,
    headers: {
      'Content-Type': 'application/json',
      ...(Cypress.env('API_TOKEN') ? { Authorization: `Bearer ${Cypress.env('API_TOKEN')}` } : {})
    }
  }
  return cy.request({ ...defaults, ...options })
})

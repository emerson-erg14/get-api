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
import './apiFgtsCommands'
import './appInsightsCommands'
import './apiFiltrosCommands'
import './apiUsuarioCommands'
import './apiAutoContratacaoCommands'
import './apiCreditoPrivadoCommands'
import './apiListaIndicacoesCommands'
import './apiInssCommands'
import './apiOutrosCommands'
import '@bahmutov/cy-api/support'

// Alternatively you can use CommonJS syntax:
// require('./commands')

// Helper API sem plugin
Cypress.Commands.add('api', (options) => {
  const defaults = {
    failOnStatusCode: false,
    timeout: 60000,
    headers: {
      'Content-Type': 'application/json',
      ...(Cypress.env('API_TOKEN') ? { Authorization: `Bearer ${Cypress.env('API_TOKEN')}` } : {})
    }
  }
  return cy.request({ ...defaults, ...options })
})

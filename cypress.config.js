const { defineConfig } = require('cypress')
require('dotenv').config()

module.exports = defineConfig({
  e2e: {
    specPattern: (() => {
      const tag = process.env.CYPRESS_TAG || 'Prod';
      const basePatterns = [
        'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
        'cypress/api/**/*.cy.{js,ts}'
      ];
      
      if (tag === 'Prod') {
        basePatterns.push('cypress/integration/**/*.spec.{js,ts}');
      } else if (tag === 'Hml') {
        basePatterns.push('cypress/integration/INSS/**/*.spec.{js,ts}');
      }
      
      return basePatterns;
    })(),
    excludeSpecPattern: [
      '**/__snapshots__/*',
      '**/__image_snapshots__/*'
    ],
    supportFile: 'cypress/support/index.js',
    baseUrl: process.env.API_BASE_URL || 'https://api.nossafintech.com.br',
    retries: { runMode: 1, openMode: 0 },
    defaultCommandTimeout: 30000,
    requestTimeout: 60000,
    setupNodeEvents(on, config) {
      // Configuração otimizada para evitar problemas com tsx loader
      on('before:browser:launch', (browser, launchOptions) => {
        if (browser.name === 'chrome' && browser.isHeadless) {
          launchOptions.args.push('--disable-gpu')
          launchOptions.args.push('--no-sandbox')
          launchOptions.args.push('--disable-dev-shm-usage')
        }
        return launchOptions
      })
      
      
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
        swaggerUrl: process.env.SWAGGER_URL || 'https://api.nossafintech.com.br/swagger/v1/swagger.json',
        apiLoginUrl: process.env.API_LOGIN_URL || 'https://api.nossafintech.com.br',
        apiBaseUrl: process.env.API_BASE_URL || 'https://api.nossafintech.com.br',
        apiLoginUrlHml: process.env.API_LOGIN_URL_HML || 'https://api.hml.nossafintech.com.br',
        apiBaseUrlHml: process.env.API_BASE_URL_HML || 'https://api.hml.nossafintech.com.br',
        ipUser: process.env.IP_USER || '45.6.130.27',
        latitude: process.env.LATITUDE || '-19.626868774267518',
        longitude: process.env.LONGITUDE || '-44.04796943598317',
        antaresUrlProd: process.env.ANTARES_URL_PROD || 'https://antares.fintechdocorban.com.br/api',
        antaresLogin: process.env.ANTARES_LOGIN,
        antaresPassword: process.env.ANTARES_PASSWORD,
        antaresIpUser: process.env.ANTARES_IP_USER,
        antaresLatitude: process.env.ANTARES_LATITUDE,
        antaresLongitude: process.env.ANTARES_LONGITUDE,
        nemesysUrlHml: process.env.NEMESYS_URL_HML || 'https://nemesys.hml.nossafintech.com.br/api',
        nemesysUrlProd: process.env.NEMESYS_URL_PROD || 'https://nemesys.nossafintech.com.br/api',
        CYPRESS_TAG: process.env.CYPRESS_TAG || 'Prod'
    },
    video: true
})

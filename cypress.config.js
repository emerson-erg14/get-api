const { defineConfig } = require('cypress')

module.exports = defineConfig({
  url: 'https://stacceptdeveastus2.z20.web.core.windows.net',
  email: 'conecttech.consultor',
  senha: 'Banco@2025',
  reporter: 'cypress-multi-reporters',
  watchForFileChanges: false,
  reporterOptions: {
    reporterEnabled: 'mochawesome',
    mochawesomeReporterOptions: {
      reportDir: 'cypress/reports/mocha',
      quite: true,
      overwrite: false,
      html: false,
      json: true,
    },
  },
  projectId: 'pm3i8p',
  e2e: {
    // We've imported your old cypress plugins here.
    // You may want to clean this up later by importing these.
    setupNodeEvents(on, config) {
      return require('./cypress/plugins/index.js')(on, config)
    },
    specPattern: 'cypress/e2e/**/*.{js,jsx,ts,tsx}',
  },
})

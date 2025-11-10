const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.saucedemo.com', // URL base para las pruebas E2E
    env: {
      petstoreApi: 'https://petstore.swagger.io/v2' // URL base de la API Petstore
    },
    specPattern: [
      'cypress/e2e/**/*.{cy,spec}.{js,jsx,ts,tsx}',
      'cypress/api/**/*.{cy,spec}.{js,jsx,ts,tsx}'
    ],
    setupNodeEvents(on, config) {
      return config;
    },
  },
});

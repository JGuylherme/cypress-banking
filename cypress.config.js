const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    baseUrl: 'https://www.qaplayground.com/bank',
    setupNodeEvents(on, config) { },
  },
});

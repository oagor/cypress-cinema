const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: "ytxhhq",
  forceHttp1: true,
  e2e: {
    baseUrl: "http://qamid.tmweb.ru",
    viewportWidth: 1280,
    viewportHeight: 800,
    pageLoadTimeout: 120000,
    defaultCommandTimeout: 10000,
    requestTimeout: 30000,
    retries: {
      runMode: 4,
      openMode: 0,
    },
    setupNodeEvents(on, config) {},
  },
});
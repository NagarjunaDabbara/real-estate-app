// @ts-check
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  fullyParallel: false, // We'll run tests one by one to avoid DB conflicts
  reporter: 'html', // Generates a nice report after tests run
  use: {
    baseURL: 'http://localhost:5000', // Our backend URL!
    trace: 'on-first-retry',
  },
});
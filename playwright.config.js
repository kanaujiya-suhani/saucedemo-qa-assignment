// @ts-check
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { screenshot: 'only-on-failure', trace: 'retain-on-failure' },
  projects: [
    {
      name: 'ui',
      testDir: './tests/ui',
      use: { baseURL: 'https://www.saucedemo.com', browserName: 'chromium' },
    },
    {
      name: 'api',
      testDir: './tests/api',
      use: { baseURL: 'https://reqres.in' },
    },
  ],
});

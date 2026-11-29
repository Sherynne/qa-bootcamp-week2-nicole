import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'https://practicesoftwaretesting.com',
    // This app marks elements with data-test instead of data-testid
    testIdAttribute: 'data-test',
  },
});

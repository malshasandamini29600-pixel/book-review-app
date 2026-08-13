import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests', timeout: 30000, retries: 1,
  reporter: [['list'], ['html', { outputFolder: 'test-results/html', open: 'never' }]],
  use: { baseURL: process.env.TEST_WEB_BASE_URL || 'http://127.0.0.1:3000', screenshot: 'only-on-failure', trace: 'retain-on-failure' },
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } }]
});

import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  workers: 1,
  use: {
    baseURL: 'http://127.0.0.1:3216',
    channel: process.env.PW_CHANNEL || 'chrome',
  },
  webServer: {
    command: 'npm run start -- --hostname 127.0.0.1 --port 3216',
    url: 'http://127.0.0.1:3216',
    reuseExistingServer: false,
  },
});

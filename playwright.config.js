import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    screenshot: 'only-on-failure', // automatically capture only when test fails
    video: 'retain-on-failure',    // optional: record video for failed tests
  },
});
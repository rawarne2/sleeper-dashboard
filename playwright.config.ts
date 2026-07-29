import { defineConfig, devices } from '@playwright/test';

const PREVIEW_PORT = 4173;

export type ApiOptions = { mockApi: boolean };

export default defineConfig<ApiOptions>({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://localhost:${PREVIEW_PORT}`,
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium-mocked',
      use: { ...devices['Desktop Chrome'], mockApi: true },
    },
    {
      name: 'chromium-live',
      use: { ...devices['Desktop Chrome'], mockApi: false },
      testIgnore: /error-screen/,
    },
  ],
  webServer: {
    command: `npm run build && npm run preview -- --port ${PREVIEW_PORT} --strictPort`,
    url: `http://localhost:${PREVIEW_PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
    env: { VITE_API_URL: 'http://localhost:5001/api' },
  },
});

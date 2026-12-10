import { defineConfig, devices } from '@playwright/test';

export const appURL = 'http://127.0.0.1:6180';
export const storybookURL = 'http://127.0.0.1:6181';

export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 30_000,
  fullyParallel: true,
  workers: 4,
  use: { baseURL: appURL, reducedMotion: 'reduce', trace: 'retain-on-failure' },
  projects: [
    { name: 'chromium', use: { ...devices['Pixel 7'], browserName: 'chromium' } },
    { name: 'webkit', use: { ...devices['iPhone 13'], browserName: 'webkit' } },
  ],
  webServer: [
    { command: 'npm run build && npm run preview -- --host 127.0.0.1 --port 6180', url: appURL, timeout: 120_000 },
    { command: 'npm run build-storybook && npm run preview -- --host 127.0.0.1 --port 6181 --outDir storybook-static', url: storybookURL, timeout: 120_000 },
  ],
});

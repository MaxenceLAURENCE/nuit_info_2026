import { defineConfig, devices } from '@playwright/test';

const url = 'http://localhost:4173/nuit_info_2026/';

export default defineConfig({
  testDir: 'e2e',
  use: { baseURL: url },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: { command: 'npm run preview -- --port 4173 --strictPort', url },
});

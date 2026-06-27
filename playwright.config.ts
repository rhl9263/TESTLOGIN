import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

// This configures Playwright to link your feature files to your step definitions
const bddGrid = defineBddConfig({
  features: './features/*.feature',
  steps: './step-definitions/**/*.ts', 
  outputDir: './tests',
});

export default defineConfig({
  // Points Playwright to the auto-generated BDD files
  testDir: bddGrid,
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: 'html',
  use: {
    baseURL: 'https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
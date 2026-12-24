import { defineConfig } from '@playwright/test';
import { cucumberReporter, defineBddConfig } from 'playwright-bdd';
import { API_PORT, APP_PORT, DATABASE_NAME } from './e2e/environment.ts';

// The tests open the same database file as the backend they start.
process.env.DATABASE_NAME = DATABASE_NAME;

export default defineConfig({
  testDir: defineBddConfig({
    features: 'features/**/*.feature',
    steps: 'e2e/**/*.ts',
    // An example that nobody has built yet is skipped, and the requirements viewer shows it as not run.
    missingSteps: 'skip-scenario',
  }),
  // The requirements viewer reads the JSON report.
  reporter: [['list'], cucumberReporter('json', { outputFile: 'results/cucumber.json' })],
  // All examples share one database, so they run one at a time.
  workers: 1,
  use: {
    baseURL: `http://localhost:${APP_PORT}`,
    browserName: 'chromium',
    screenshot: 'only-on-failure',
  },
  // Own ports, database and Vite mode: `npm run dev` can run at the same time.
  webServer: [
    {
      command: 'npm run start -w backend',
      url: `http://127.0.0.1:${API_PORT}/api/incidents`,
      env: { API_PORT: String(API_PORT) },
    },
    {
      command: `npm run dev -w frontend -- --mode e2e --port ${APP_PORT}`,
      url: `http://localhost:${APP_PORT}`,
      env: { API_PORT: String(API_PORT) },
    },
  ],
});

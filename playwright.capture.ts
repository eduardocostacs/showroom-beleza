import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: 'tests',
  testMatch: '**/capture.spec.ts',
  reporter: 'line',
  timeout: 120000,
  use: {
    baseURL: 'http://127.0.0.1:4731',
  },
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 4731 --strictPort',
    url: 'http://127.0.0.1:4731',
    reuseExistingServer: true,
    timeout: 120000,
  },
})

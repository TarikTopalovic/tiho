import { defineConfig, devices } from '@playwright/test'

// End-to-end tests run against the production build (vite preview): only a build has the encrypted help file,
// so only a build tests the door for real. "npm run e2e", or one browser: "npm run e2e -- --project=chromium".
// A fake microphone for the voice-note test (Chromium and Firefox; WebKit has none, see e2e/diary.spec.ts).
const FAKE_MIC = ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream']

const PORT = Number(process.env.E2E_PORT ?? 4173) // where the preview of the production build listens

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  use: { baseURL: `http://localhost:${PORT}`, trace: 'retain-on-failure' },
  webServer: [
    {
      command: `npm run build && npx vite preview --port ${PORT} --strictPort`,
      env: { TIHO_PARTNERS: `http://localhost:${PORT + 100}` }, // the partner site below may frame the cover; 127.0.0.1 may not
      url: `http://localhost:${PORT}`,
      reuseExistingServer: !process.env.CI,
      timeout: 180_000,
    },
    // The partner site (partner/), on another port and so another origin, the way a partner's website is to the cover.
    {
      command: `npm run build:partner && npx vite preview --config vite.partner.config.ts --port ${PORT + 100} --strictPort --host`, // --host: also reachable as 127.0.0.1, a second origin for tests
      url: `http://localhost:${PORT + 100}`,
      reuseExistingServer: !process.env.CI,
      timeout: 180_000,
    },
  ],
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], launchOptions: { args: FAKE_MIC } } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'], launchOptions: { firefoxUserPrefs: { 'media.navigator.streams.fake': true, 'media.navigator.permission.disabled': true } } } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'pixel', use: { ...devices['Pixel 7'], launchOptions: { args: FAKE_MIC } } },
    { name: 'iphone', use: { ...devices['iPhone 15'] } },
    { name: 'ipad', use: { ...devices['iPad Pro 11'] } },
  ],
})

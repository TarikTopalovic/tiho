import { defineConfig, devices } from '@playwright/test'

// End-to-end tests run against the production build (vite preview): only a build has the encrypted help file,
// so only a build tests the door for real. "npm run e2e", or one browser: "npm run e2e -- --project=chromium".
// A fake microphone for the voice-note test (Chromium and Firefox; WebKit has none, see e2e/diary.spec.ts).
const FAKE_MIC = ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream']

const PORT = Number(process.env.E2E_PORT ?? 4273) // where the preview of the production build listens
const SERVER = 'http://localhost:8887'
const PASSWORD = 'e2e-only-password-1' // a made-up password for two throw-away accounts in a throw-away database

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  use: { baseURL: `http://localhost:${PORT}`, trace: 'retain-on-failure' },
  webServer: [
    {
      // The cover and the help, built with the server's address inside the help, and the admin pages the server serves.
      command: `npm run build && npm run build:admin && npx vite preview --port ${PORT} --strictPort`,
      url: `http://localhost:${PORT}`,
      reuseExistingServer: !process.env.CI,
      timeout: 240_000,
      // the partner site below may frame the cover (127.0.0.1 may not)
      env: { TIHO_API: SERVER, TIHO_PARTNERS: `http://localhost:${PORT + 100}` },
    },
    // The partner site (partner/), on another port and so another origin, the way a partner's website is to the cover.
    {
      command: `npm run build:partner && npx vite preview --config vite.partner.config.ts --port ${PORT + 100} --strictPort --host`, // --host: also reachable as 127.0.0.1, a second origin for tests
      url: `http://localhost:${PORT + 100}`,
      reuseExistingServer: !process.env.CI,
      timeout: 180_000,
    },
    {
      // The real server, on a fresh database, with two accounts, SMS to the console, and the fakes below as the outside world.
      command: `rm -f test-results/e2e.db* && mkdir -p test-results && printf '${PASSWORD}\\n' | node server/cli.ts create-user admin@e2e.test admin Tiho && printf '${PASSWORD}\\n' | node server/cli.ts create-user ngo@e2e.test ngo "Organizacija A" && node server/index.ts`,
      url: `${SERVER}/api/health`,
      reuseExistingServer: !process.env.CI,
      timeout: 60_000,
      env: {
        PORT: '8887', DB_PATH: 'test-results/e2e.db', TEST_MODE: '1', SMS_PROVIDER: 'console', PUBLIC_URL: SERVER,
        ALLOWED_ORIGINS: `http://localhost:${PORT}`, LIMIT_SCALE: '1000', SOS_DAILY_CAP: '100000', ASK_DAILY_CAP: '100000',
        TSA_URL: 'http://localhost:8892/tsr', ANTHROPIC_BASE_URL: 'http://localhost:8891',
      },
    },
    { command: 'node e2e/fakes.ts', url: 'http://localhost:8892', reuseExistingServer: !process.env.CI, timeout: 30_000 },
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

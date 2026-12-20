import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4181';

/** Browser tests of the built site. Run `yarn build` first. */
export default defineConfig({
  testDir: 'src/app/tests/e2e',
  testMatch: '*.e2e.ts',
  fullyParallel: true,
  workers: 4,
  use: { baseURL },
  webServer: {
    command: 'node scripts/serve-pages.mjs 4181',
    url: baseURL,
    // A server from another checkout would test the wrong build.
    reuseExistingServer: false,
  },
});

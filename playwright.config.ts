import { defineConfig } from '@playwright/test';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const baseURL = 'http://127.0.0.1:3211';
export default defineConfig({
  testDir: './tests',
  workers: 1,
  timeout: 240000,
  use: { baseURL, channel: 'chrome', actionTimeout: 12000, reducedMotion: 'reduce' },
  webServer: {
    command: 'npm run start -- --hostname 127.0.0.1 --port 3211',
    url: baseURL,
    timeout: 90000,
    reuseExistingServer: false,
    env: {
      BTB_DATA_DIR: mkdtempSync(join(tmpdir(), 'btb-test-')),
      SMTP_HOST: '',
      DATABASE_URL: '',
      VERCEL: '',
      VERCEL_ENV: '',
      NEXT_TELEMETRY_DISABLED: '1',
    },
  },
});

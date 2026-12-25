import { defineConfig, chromium } from '@playwright/test';
import fs from 'fs';
import os from 'os';
import path from 'path';

const PORT = 3131;
const E2E_DATA_DIR = path.resolve(process.cwd(), 'test-results', 'e2e-seed-data');

function resolveChromiumExecutable() {
  const defaultPath = chromium.executablePath();
  if (defaultPath && fs.existsSync(defaultPath)) return undefined;

  const cacheRoots = [
    process.env.PLAYWRIGHT_BROWSERS_PATH,
    process.env.LOCALAPPDATA ? path.join(process.env.LOCALAPPDATA, 'ms-playwright') : null,
    path.join(os.homedir(), '.cache', 'ms-playwright')
  ].filter(Boolean);

  for (const root of cacheRoots) {
    if (!fs.existsSync(root)) continue;
    const shellDirs = fs.readdirSync(root)
      .filter((d) => /^chromium_headless_shell-\d+$/.test(d))
      .sort((a, b) => Number(b.split('-')[1]) - Number(a.split('-')[1]));

    for (const dir of shellDirs) {
      const candidates = [
        path.join(root, dir, 'chrome-headless-shell-win64', 'chrome-headless-shell.exe'),
        path.join(root, dir, 'chrome-headless-shell-linux64', 'chrome-headless-shell'),
        path.join(root, dir, 'chrome-headless-shell-mac-arm64', 'chrome-headless-shell')
      ];
      for (const candidate of candidates) {
        if (fs.existsSync(candidate)) return candidate;
      }
    }

    const dirs = fs.readdirSync(root)
      .filter((d) => /^chromium-\d+$/.test(d))
      .sort((a, b) => Number(b.split('-')[1]) - Number(a.split('-')[1]));

    for (const dir of dirs) {
      const candidates = [
        path.join(root, dir, 'chrome-win64', 'chrome.exe'),
        path.join(root, dir, 'chrome-win', 'chrome.exe'),
        path.join(root, dir, 'chrome-linux', 'chrome'),
        path.join(root, dir, 'chrome-mac', 'Chromium.app', 'Contents', 'MacOS', 'Chromium')
      ];
      for (const candidate of candidates) {
        if (fs.existsSync(candidate)) return candidate;
      }
    }
  }
  return undefined;
}

const defaultPath = chromium.executablePath();
const hasDefaultChromium = Boolean(defaultPath && fs.existsSync(defaultPath));
const fallbackExecutablePath = hasDefaultChromium ? undefined : resolveChromiumExecutable();
const useMsEdgeChannel = !hasDefaultChromium && process.platform === 'win32';

export default defineConfig({
  testDir: './tests',
  testMatch: /.*\.spec\.mjs$/,
  fullyParallel: false,
  workers: 2,
  retries: 0,
  timeout: 45_000,
  expect: {
    timeout: 10_000
  },
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    ...(useMsEdgeChannel
      ? { channel: 'msedge' }
      : fallbackExecutablePath
        ? { launchOptions: { executablePath: fallbackExecutablePath } }
        : {})
  },
  webServer: {
    command: `npx next start -H 127.0.0.1 -p ${PORT}`,
    url: `http://127.0.0.1:${PORT}/api/health`,
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
    env: {
      PORT: String(PORT),
      HOST: '127.0.0.1',
      NODE_ENV: 'production',
      EVC_DATA_DIR: E2E_DATA_DIR,
      EVC_DISABLE_EXTERNAL_DELIVERY: '1'
    }
  }
});

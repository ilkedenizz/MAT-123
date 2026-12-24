import { defineConfig } from '@playwright/test';

// Yayındaki gibi alt klasörde sunulan production build üzerinde çalışır.
// Önce: npx astro build --base /mat123/
const executablePath = process.env.CHROME_PATH;
const at = (width: number, height: number, touch = false) => ({ viewport: { width, height }, hasTouch: touch, launchOptions: { executablePath } });
export default defineConfig({
  testDir: 'tests/e2e', fullyParallel: true, workers: 4, timeout: 60_000, reporter: 'list',
  use: { baseURL: 'http://localhost:4330/mat123/', locale: 'tr-TR' },
  webServer: { command: 'npx astro preview --base /mat123/ --port 4330', url: 'http://localhost:4330/mat123/', reuseExistingServer: true },
  projects: [{ name: 'masaustu', use: at(1366, 850) }, { name: 'tablet', use: at(820, 1180, true) }, { name: 'telefon', use: at(375, 740, true) }],
});

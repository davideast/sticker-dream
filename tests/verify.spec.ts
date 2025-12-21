import { test, expect } from '@playwright/test';
import { exec } from 'child_process';

test.describe('Sticker Dream Verification', () => {
  let serverProcess;

  test.beforeAll(async () => {
    serverProcess = exec('__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS=.com vite --host 0.0.0.0 --port 3000');
    // Wait for the server to be ready. A simple delay is often enough for local dev servers.
    await new Promise(resolve => setTimeout(resolve, 5000));
  });

  test.afterAll(async () => {
    serverProcess.kill();
  });

  test('take screenshot', async ({ page }) => {
    await page.goto('http://localhost:3000');
    await expect(page).toHaveTitle(/Sticker Dream/);
    await page.screenshot({ path: '/home/jules/verification/sticker-dream.png', fullPage: true });
  });
});

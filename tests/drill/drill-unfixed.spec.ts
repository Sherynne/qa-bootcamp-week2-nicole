
import { test, expect } from '@playwright/test';
import { pathToFileURL } from 'url';
import path from 'path';

test('Drill: Save shows a message (unfixed)', async ({ page }) => {
  const fileUrl = pathToFileURL(path.join(__dirname, 'index.html')).href;
  await page.goto(fileUrl);

  await page.getByRole('button', { name: 'Save' }).click();

  // Fixed wait on purpose: this is the unfixed drill
  await page.waitForTimeout(500);

  // Read the message once, then check it with a plain (non-retrying) check
  const message = await page.locator('#status').textContent();
  expect(message).toBe('Saved');
});
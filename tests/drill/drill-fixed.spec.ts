
import { test, expect } from '@playwright/test';
import { pathToFileURL } from 'url';
import path from 'path';

test('Drill: Save shows a message (fixed)', async ({ page }) => {
  const fileUrl = pathToFileURL(path.join(__dirname, 'index.html')).href;
  await page.goto(fileUrl);

  await page.getByRole('button', { name: 'Save' }).click();

  // Waits until the message actually says Saved, however long that takes
  await expect(page.locator('#status')).toHaveText('Saved');
});
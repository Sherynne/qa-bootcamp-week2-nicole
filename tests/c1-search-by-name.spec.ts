
import { test, expect } from '@playwright/test';
import { ProductSearchPage } from '../pages/ProductSearchPage';

test('C1 Search by name', async ({ page }) => {
  const searchPage = new ProductSearchPage(page);

  await searchPage.goto();
  await searchPage.search('pliers');

  // Results are loaded and the first product matches
  await expect(searchPage.searchCaption).toBeVisible();
  await expect(searchPage.productNames.first()).toContainText(/pliers/i);

  // Every product shown must match: no product without "pliers" may be listed
  await expect(
    searchPage.productNames.filter({ hasNotText: /pliers/i })
  ).toHaveCount(0);
});
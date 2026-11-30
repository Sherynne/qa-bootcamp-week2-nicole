
import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/search-page';

// A deliberately nonsense term, so it will never match a real product
const UNAVAILABLE_PRODUCT = 'zzqx-no-such-product';

test('TC-01-03: search for an unavailable product name', async ({ page }) => {
  const search = new SearchPage(page);

  await search.open();

  // Control: the homepage lists products, which proves the productCards
  // locator works. Without this, "0 products" below could pass for the wrong reason.
  await expect(search.productCards.first()).toBeVisible();

  await search.searchFor(UNAVAILABLE_PRODUCT);

  await expect(search.noResultsMessage).toBeVisible();
  await expect(search.productCards).toHaveCount(0);
});
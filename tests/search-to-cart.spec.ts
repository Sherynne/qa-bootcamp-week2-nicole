import { test, expect } from '@playwright/test';
import { SearchPage } from '../pages/search-page';

test('search for Hammer and add it to the cart', async ({ page }) => {
  const search = new SearchPage(page);

  await search.open();
  await search.searchFor('hammer');
  await expect(page.getByRole('heading', { name: 'Searched for: hammer', exact: true })).toBeVisible();

  const hammerResult = page.getByRole('link').filter({
    has: page.getByRole('heading', { name: 'Hammer', exact: true }),
  });
  await expect(hammerResult).toHaveCount(1);
  await hammerResult.click();

  await expect(page.getByRole('heading', { name: 'Hammer', exact: true })).toBeVisible();
  await expect(page.getByText('$12.58', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Add to cart', exact: true }).click();
  await expect(page.getByRole('alert')).toHaveText('Product added to shopping cart.');

  await page.locator('[data-test="nav-cart"]').click();

  const hammerRow = page.getByRole('row').filter({
    has: page.getByRole('cell', { name: 'Hammer', exact: true }),
  });
  await expect(hammerRow).toBeVisible();
  await expect(hammerRow.getByRole('spinbutton', { name: 'Quantity for Hammer' })).toHaveValue('1');
  await expect(hammerRow.getByRole('cell').nth(2)).toHaveText('$12.58');
  await expect(hammerRow.getByRole('cell').nth(3)).toHaveText('$12.58');

  const cartTotalRow = page.getByRole('row').filter({
    has: page.getByText('Total', { exact: true }),
  });
  await expect(cartTotalRow.getByRole('cell').nth(3)).toHaveText('$12.58');
});

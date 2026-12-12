
import { test, expect } from '@playwright/test';

// The with-bugs site uses hash routing, so every route starts with /#/
const BASE_URL = 'https://with-bugs.practicesoftwaretesting.com/#/';

test.describe('Toolshop UI (with-bugs)', () => {
  test('home page has the expected title', async ({ page }) => {
    await page.goto(BASE_URL);

    await expect(page).toHaveTitle(
      'Practice Software Testing - Toolshop - v5.0 with bugs'
    );
  });

  test('search for "pliers" returns only products with "pliers" in the name', async ({ page }) => {
    await page.goto(BASE_URL);

    // Locate the search box and search button.
    const searchBox = page.getByRole('textbox');
    const searchButton = page.getByRole('button', {
      name: /^\s*Sea?rch\s*$/i
    });

    await searchBox.fill('pliers');
    await searchButton.click();

    // Wait for search results to complete.
    await expect(
      page.getByRole('heading', { name: /Searched for: pliers/i })
    ).toBeVisible();

    await expect(
      page.locator('[data-test="search_completed"]')
    ).toBeAttached();

    // Locate product names.
    const productNames = page
      .getByRole('link')
      .getByRole('heading', { level: 5 });

    // Confirm that at least one product is returned.
    await expect(
      productNames,
      'search for "pliers" should return at least one product'
    ).not.toHaveCount(0);

    const count = await productNames.count();

    // Confirm every returned product contains "pliers".
    for (let i = 0; i < count; i++) {
      await expect(productNames.nth(i)).toContainText(/pliers/i);
    }
  });

  test('invalid login is rejected with an error message', async ({ page }) => {
    await page.goto(`${BASE_URL}auth/login`);

    await page
      .getByRole('textbox', { name: 'Your E-mail *' })
      .fill('not.a.user@example.com');

    await page
      .locator('app-password-input')
      .getByPlaceholder('Your password *')
      .fill('WrongPassword123!');

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(
      page.getByText('Invalid email or password')
    ).toBeVisible();
  });
});




import { test, expect } from '@playwright/test';

test('products returns a list of products', async ({ request }) => {
  const response = await request.get(
    'https://api.practicesoftwaretesting.com/products'
  );

  // Check HTTP response status
  expect(response.status()).toBe(200);

  // Convert response to JSON
  const body = await response.json();

  // Check that products are returned
  expect(body.data.length).toBeGreaterThan(0);

  // Check that the first product has a name property
  expect(body.data[0]).toHaveProperty('name');
});

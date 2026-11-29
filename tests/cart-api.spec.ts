import { test, expect } from '@playwright/test';

test.describe('Cart API', () => {
  let cartId: string | undefined;

  test.beforeEach(() => {
    cartId = undefined;
  });

  // Runs after every test, including failed ones, so no cart is left behind.
  test.afterEach(async ({ request }) => {
    if (cartId) {
      await request.delete(`https://api.practicesoftwaretesting.com/carts/${cartId}`);
    }
  });

  test('creates a cart, adds a product and returns the expected fields', async ({ request }) => {
    const productsResponse = await request.get('https://api.practicesoftwaretesting.com/products');
    expect(productsResponse.status()).toBe(200);
    const products = await productsResponse.json();
    const productId = products.data[0].id;

    const createResponse = await request.post('https://api.practicesoftwaretesting.com/carts');
    expect(createResponse.status()).toBe(201);
    const created = await createResponse.json();
    cartId = created.id;
    expect(cartId).toBeTruthy();

    const addResponse = await request.post(
      `https://api.practicesoftwaretesting.com/carts/${cartId}`,
      { data: { product_id: productId, quantity: 1 } }
    );
    expect(addResponse.status()).toBe(200);

    const cartResponse = await request.get(`https://api.practicesoftwaretesting.com/carts/${cartId}`);
    expect(cartResponse.status()).toBe(200);
    const cart = await cartResponse.json();
    expect(cart.id).toBe(cartId);
    expect(cart.cart_items).toHaveLength(1);
    expect(cart.cart_items[0].product_id).toBe(productId);
    expect(cart.cart_items[0].quantity).toBe(1);
  });

  test('returns 404 for a cart id that does not exist', async ({ request }) => {
    const response = await request.get(
      'https://api.practicesoftwaretesting.com/carts/does-not-exist-000'
    );
    expect(response.status()).toBe(404);
  });
});
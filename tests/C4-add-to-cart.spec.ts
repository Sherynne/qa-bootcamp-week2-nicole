
import { test, expect } from '@playwright/test';
import { API, JSON_HEADERS, Cart, getValidProductId, deleteCart } from './helpers/cartApi';

test('C4 Add to a cart', async ({ request }) => {
  let cartId: string | undefined;

  try {
    const productId = await getValidProductId(request);

    // Create the cart: no body is needed, it creates an empty cart
    const created = await request.post(`${API}/carts`, { headers: JSON_HEADERS });
    expect(created.status()).toBe(201);
    cartId = (await created.json()).id as string;

    // Add a valid product to that cart
    const added = await request.post(`${API}/carts/${cartId}`, {
      headers: JSON_HEADERS,
      data: { product_id: productId, quantity: 1 },
    });
    expect(added.status()).toBe(200);

    // Read the cart back and confirm the right product is in it
    const fetched = await request.get(`${API}/carts/${cartId}`, { headers: JSON_HEADERS });
    expect(fetched.status()).toBe(200);
    const cart = (await fetched.json()) as Cart;
    expect(cart.cart_items).toHaveLength(1);
    expect(cart.cart_items[0].product_id).toBe(productId);
    expect(cart.cart_items[0].quantity).toBe(1);
  } finally {
    // Cleanup runs even if an assertion above fails
    if (cartId) {
      await deleteCart(request, cartId);
    }
  }
});
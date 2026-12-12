
import { APIRequestContext, expect } from '@playwright/test';

export const API = 'https://api.practicesoftwaretesting.com';
export const JSON_HEADERS = { Accept: 'application/json' };

export interface CartItem {
  product_id: string;
  quantity: number;
}

export interface Cart {
  id: string;
  cart_items: CartItem[];
}

// Get the id of a product that really exists, so the test does not hard-code one
export async function getValidProductId(request: APIRequestContext): Promise<string> {
  const response = await request.get(`${API}/products`, { headers: JSON_HEADERS });
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.data.length).toBeGreaterThan(0);
  return body.data[0].id;
}

export async function deleteCart(request: APIRequestContext, cartId: string): Promise<void> {
  const response = await request.delete(`${API}/carts/${cartId}`, { headers: JSON_HEADERS });
  expect([200, 204]).toContain(response.status());
}
// =============================================================================
// test7.spec.js — TEST 7: NEGATIVE API TEST
// - Call invalid endpoint
// - Send invalid data
// - Validate error response
// =============================================================================

const { test, expect } = require('@playwright/test');

test.describe('Test 7: Negative API Test', () => {

  test('JPH — call invalid endpoint, validate 404 error response', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/99999');

    expect(response.status()).toBe(404);
  });

  test('DummyJSON — send invalid ID, validate error message in response', async ({ request }) => {
    const response = await request.get('https://dummyjson.com/products/99999');

    expect(response.status()).toBe(404);

    const body = await response.json();
    expect(body).toHaveProperty('message');
  });

});

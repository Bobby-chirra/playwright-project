// =============================================================================
// test5.spec.js — TEST 5: QUERY PARAMS
// - Send request with query parameters
// - Validate filtered response
// =============================================================================

const { test, expect } = require('@playwright/test');

test.describe('Test 5: Query Params', () => {

  test('JPH — filter posts by userId, validate all results match', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts', {
      params: { userId: 1 },
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.length).toBeGreaterThan(0);
    body.forEach(post => expect(post.userId).toBe(1));
  });

});
// =============================================================================
// test1.spec.js — TEST 1: GET REQUEST
// - Fetch data
// - Validate status code
// - Validate response structure
// =============================================================================

const { test, expect } = require('@playwright/test');

test.describe('Test 1: GET Request', () => {

  test('JPH — fetch a post, validate status and structure', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');

    // Validate status code
    expect(response.status()).toBe(200);

    // Validate response structure
    const body = await response.json();
    expect(body).toHaveProperty('id');
    expect(body).toHaveProperty('title');
    expect(body).toHaveProperty('body');
    expect(body).toHaveProperty('userId');
  });

});
// =============================================================================
// test4.spec.js — TEST 4: DELETE REQUEST
// - Delete resource
// - Validate delete response
// =============================================================================

const { test, expect } = require('@playwright/test');

test.describe('Test 4: DELETE Request', () => {

  test('JPH — delete a post, validate 200 and empty response', async ({ request }) => {
    const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1');

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toEqual({});
  });

});
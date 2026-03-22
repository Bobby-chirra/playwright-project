// =============================================================================
// test3.spec.js — TEST 3: PUT / PATCH REQUEST
// - Update existing resource
// - Validate updated fields
// =============================================================================

const { test, expect } = require('@playwright/test');

test.describe('Test 3: PUT / PATCH Request', () => {

  test('JPH — PATCH update title of a post, validate updated field', async ({ request }) => {
    const patch = { title: 'Updated Title' };

    const response = await request.patch('https://jsonplaceholder.typicode.com/posts/1', {
      data: patch,
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.title).toBe(patch.title);
  });

});

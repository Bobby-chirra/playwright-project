// =============================================================================
// test6.spec.js — TEST 6: RESPONSE VALIDATION
// - Validate: status, headers, JSON structure, data types
// =============================================================================

const { test, expect } = require('@playwright/test');

test.describe('Test 6: Response Validation', () => {

  test('JPH — validate status, headers, JSON structure, and data types', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');

    // Status
    expect(response.status()).toBe(200);

    // Headers
    expect(response.headers()['content-type']).toContain('application/json');

    // JSON structure
    const body = await response.json();
    expect(body).toHaveProperty('id');
    expect(body).toHaveProperty('title');
    expect(body).toHaveProperty('body');
    expect(body).toHaveProperty('userId');

    // Data types
    expect(typeof body.id).toBe('number');
    expect(typeof body.title).toBe('string');
  });

});

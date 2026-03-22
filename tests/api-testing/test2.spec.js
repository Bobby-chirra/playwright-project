// =============================================================================
// test2.spec.js — TEST 2: POST REQUEST
// - Send request with payload
// - Validate response contains created data
// =============================================================================

const { test, expect } = require('@playwright/test');

test.describe('Test 2: POST Request', () => {

  test('JPH — send POST with payload, validate response contains created data', async ({ request }) => {
    const payload = {
      title: 'Playwright Test Post',
      body: 'Created during API testing.',
      userId: 1,
    };

    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
      data: payload,
    });

    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body).toHaveProperty('id');
    expect(body.title).toBe(payload.title);
  });

});
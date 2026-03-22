// // =============================================================================
// test10.spec.js — TEST 10: BASIC PERFORMANCE CHECK
// - Measure response time
// - Validate it is within acceptable range
// =============================================================================

const { test, expect } = require('@playwright/test');

const THRESHOLD_MS = 3000;

test.describe('Test 10: Basic Performance Check', () => {

  test('JPH — GET /posts/1 responds within 3000ms', async ({ request }) => {
    const start = Date.now();
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    const duration = Date.now() - start;

    expect(response.status()).toBe(200);
    console.log(`Response time: ${duration}ms`);
    expect(duration).toBeLessThan(THRESHOLD_MS);
  });

  test('DummyJSON — GET /products/1 responds within 3000ms', async ({ request }) => {
    const start = Date.now();
    const response = await request.get('https://dummyjson.com/products/1');
    const duration = Date.now() - start;

    expect(response.status()).toBe(200);
    console.log(`Response time: ${duration}ms`);
    expect(duration).toBeLessThan(THRESHOLD_MS);
  });

});


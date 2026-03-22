// =============================================================================
// test9.spec.js — TEST 9: DATA-DRIVEN API TEST
// - Use multiple IDs from test-data
// - Validate responses for each
// =============================================================================

const { test, expect } = require('@playwright/test');
const testData = require('../../test-data/data.json');

test.describe('Test 9: Data-Driven API Test', () => {

  // IDs come from data.json — postIds: [1, 2, 5]
  for (const id of testData.postIds) {
    test(`JPH — GET /posts/${id} returns 200 with correct data`, async ({ request }) => {
      const response = await request.get(`https://jsonplaceholder.typicode.com/posts/${id}`);

      expect(response.status()).toBe(200);

      const body = await response.json();
      expect(body.id).toBe(id);
      expect(typeof body.title).toBe('string');
    });
  }

});






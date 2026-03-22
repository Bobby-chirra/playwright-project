// =============================================================================
// test8.spec.js — TEST 8: API CHAINING
// - Get list of items
// - Use one ID in another request
// - Validate correct data is returned
// =============================================================================

const { test, expect } = require('@playwright/test');

test.describe('Test 8: API Chaining', () => {

  test('JPH — get list of posts, use first ID to fetch its comments', async ({ request }) => {

    // Step 1: Get list of items
    const postsResponse = await request.get('https://jsonplaceholder.typicode.com/posts');
    expect(postsResponse.status()).toBe(200);

    const posts = await postsResponse.json();
    const firstPostId = posts[0].id;

    // Step 2: Use that ID in another request
    const commentsResponse = await request.get(`https://jsonplaceholder.typicode.com/posts/${firstPostId}/comments`);
    expect(commentsResponse.status()).toBe(200);

    // Step 3: Validate correct data is returned
    const comments = await commentsResponse.json();
    expect(comments.length).toBeGreaterThan(0);
    comments.forEach(comment => {
      expect(comment.postId).toBe(firstPostId);
    });
  });

});
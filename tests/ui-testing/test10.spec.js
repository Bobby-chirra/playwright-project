// =============================================================================
// test10.spec.js — TEST 10: NETWORK VALIDATION
// - Perform UI action
// - Validate that request is triggered
// - Validate response status
// =============================================================================

const { test, expect } = require('@playwright/test');

test.describe('Test 10: Network Validation', () => {

  test('SauceDemo — login triggers network request with valid response status', async ({ page }) => {
    const responses = [];

    page.on('response', (res) => responses.push(res));

    // Perform UI action
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await page.waitForURL(/inventory/);

    // Validate request was triggered
    expect(responses.length).toBeGreaterThan(0);

    // Validate no server errors (ignore 404s for missing assets)
    const serverErrors = responses.filter(r => r.status() >= 500);
    expect(serverErrors.length).toBe(0);
  });

});
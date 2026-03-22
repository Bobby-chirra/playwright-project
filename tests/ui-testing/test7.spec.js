// =============================================================================
// test7.spec.js — TEST 7: NEGATIVE LOGIN
// - Enter invalid credentials
// - Submit form
// - Validate error message
// =============================================================================

const { test, expect } = require('@playwright/test');

test.describe('Test 7: Negative Login', () => {

  test('SauceDemo — invalid credentials, validate error message', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]').fill('locked_out_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    await expect(page.locator('[data-test="error"]')).toContainText('Sorry, this user has been locked out');
  });

});
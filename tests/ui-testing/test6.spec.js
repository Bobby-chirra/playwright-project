// =============================================================================
// test6.spec.js — TEST 6: LOGIN FLOW
// - Enter valid credentials
// - Submit form
// - Validate successful login
// =============================================================================

const { test, expect } = require('@playwright/test');

test.describe('Test 6: Login Flow', () => {

  test('SauceDemo — valid credentials, submit, validate successful login', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

});
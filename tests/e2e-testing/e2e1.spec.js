// =============================================================================
// e2e1.spec.js — TEST 1: COMPLETE USER FLOW
// - Open application
// - Perform login
// - Perform main user action (add item to cart)
// - Validate final result
// URL: https://www.saucedemo.com/
// =============================================================================

const { test, expect } = require('@playwright/test');

test.describe('Test 1: Complete User Flow', () => {

  test('SauceDemo — open app, login, add item to cart, validate order confirmation', async ({ page }) => {

    // ── STEP 1: Open application ──────────────────────────────────────────────
    await page.goto('https://www.saucedemo.com/');
    await expect(page).toHaveTitle(/Swag Labs/);
    await expect(page.locator('.login_logo')).toBeVisible();

    // ── STEP 2: Perform login ─────────────────────────────────────────────────
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('.title')).toHaveText('Products');

    // ── STEP 3: Perform main user action — add item and checkout ──────────────
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/cart/);
    await expect(page.locator('.cart_item')).toHaveCount(1);

    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill('John');
    await page.locator('[data-test="lastName"]').fill('Playwright');
    await page.locator('[data-test="postalCode"]').fill('10001');
    await page.locator('[data-test="continue"]').click();

    await page.locator('[data-test="finish"]').click();

    // ── STEP 4: Validate final result ─────────────────────────────────────────
    await expect(page).toHaveURL(/checkout-complete/);
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
    await expect(page.locator('.complete-text')).toBeVisible();
  });

});


// // =============================================================================
// // e2e2.spec.js — TEST 2: NEGATIVE END-TO-END FLOW
// // - Perform invalid flow
// // - Validate system handles failure properly
// // URL: https://www.saucedemo.com/
// // =============================================================================

// const { test, expect } = require('@playwright/test');

// test.describe('Test 2: Negative End-to-End Flow', () => {

//   test('SauceDemo — invalid login blocks access and shows error', async ({ page }) => {

//     // ── STEP 1: Open application ──────────────────────────────────────────────
//     await page.goto('https://www.saucedemo.com/');
//     await expect(page).toHaveTitle(/Swag Labs/);

//     // ── STEP 2: Perform invalid flow — login with wrong credentials ───────────
//     await page.locator('[data-test="username"]').fill('locked_out_user');
//     await page.locator('[data-test="password"]').fill('secret_sauce');
//     await page.locator('[data-test="login-button"]').click();

//     // ── STEP 3: Validate system handles failure properly ──────────────────────

//     // User should remain on login page
//     await expect(page).toHaveURL('https://www.saucedemo.com/');

//     // Error message should be displayed
//     const error = page.locator('[data-test="error"]');
//     await expect(error).toBeVisible();
//     await expect(error).toContainText('Sorry, this user has been locked out');

//     // Inventory page should NOT be accessible
//     await page.goto('https://www.saucedemo.com/inventory.html');
//     await expect(page).toHaveURL('https://www.saucedemo.com/');
//   });

// });

// =============================================================================
// test9.spec.js — TEST 9: DATA-DRIVEN UI TEST
// - Use multiple inputs from test-data
// - Validate form behavior for valid and invalid data
// =============================================================================

const { test, expect } = require('@playwright/test');
const testData = require('../../test-data/data.json');

test.describe('Test 9: Data-Driven UI Test', () => {

  test('SauceDemo — valid credentials from data.json, validate login success', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]').fill(testData.validCredentials.username);
    await page.locator('[data-test="password"]').fill(testData.validCredentials.password);
    await page.locator('[data-test="login-button"]').click();

    await expect(page).toHaveURL(/inventory/);
  });

  test('SauceDemo — invalid credentials from data.json, validate error shown', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]').fill(testData.invalidCredentials.username);
    await page.locator('[data-test="password"]').fill(testData.invalidCredentials.password);
    await page.locator('[data-test="login-button"]').click();

    const error = page.locator('[data-test="error"]');
    await expect(error).toBeVisible();
    await expect(error).toContainText(testData.invalidCredentials.expectedError);
  });

});

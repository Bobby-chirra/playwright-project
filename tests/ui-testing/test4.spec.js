
// TEST 4: ASSERTIONS

// - Validate element is visible
// - Validate text content
// - Validate URL change
// - Validate attribute value


// =============================================================================
// TEST 4: ASSERTIONS
// =============================================================================

const { test, expect } = require('@playwright/test');
test.describe('Test 4: Assertions', () => {

  test('Validate element visibility, text, URL, and attribute', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');

    
    const header = page.locator('h1');
    await expect(header).toBeVisible();

    
    await expect(header).toHaveText('Welcome to the-internet');

    // Click a link and validate URL change
    await page.getByRole('link', { name: 'Form Authentication' }).click();
    await expect(page).toHaveURL(/\/login/);

    // Validate attribute value 
    const loginBtn = page.locator('[type="submit"]');
    await expect(loginBtn).toHaveAttribute('type', 'submit');
  });

  test('Validate text content on SauceDemo', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    // Validate label text
    const loginHeader = page.locator('.login_logo');
    await expect(loginHeader).toContainText('Swag Labs');

    // Validate placeholder attribute
    const userInput = page.locator('[data-test="username"]');
    await expect(userInput).toHaveAttribute('placeholder', 'Username');
  });

});

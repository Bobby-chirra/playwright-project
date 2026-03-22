 
// TEST 1: PAGE LOAD VALIDATION

// - Open a page
// - Verify page title
// - Verify main heading is visible

// =============================================================================
// TEST 1: PAGE LOAD VALIDATION
// =============================================================================

const { test, expect } = require('@playwright/test');
test.describe('Test 1: Page Load Validation', () => {

  test('Validate The Internet homepage loads correctly', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');

    await expect(page).toHaveTitle(/The Internet/i);

    const heading = page.locator('h1', { hasText: 'Welcome to the-internet' });
    await expect(heading).toBeVisible();


  });


  test('Validate SauceDemo page loads correctly', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    
    await expect(page).toHaveTitle(/Swag Labs/i);

    const logo = page.locator('.login_logo');
    await expect(logo).toBeVisible();
  });


  test('Validate TodoMVC page loads correctly', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc/');
    
    await expect(page).toHaveTitle(/TodoMVC/i);

    const heading = page.locator('h1', { hasText: 'todos' });
    await expect(heading).toBeVisible();
  });

});



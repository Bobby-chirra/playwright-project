
// TEST 2: LOCATORS VALIDATION

// - Locate elements using:
//   - text
//   - role
//   - CSS
// - Validate correct element is selected


// =============================================================================
// TEST 2: LOCATORS VALIDATION
// =============================================================================

const { test, expect } = require('@playwright/test');

test.describe('Test 2: Locators Validation', () => {

  test('Locate elements using text, role, and CSS selectors', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');
    
    const byText = page.getByText('Available Examples');
    await expect(byText).toBeVisible();

    const formAuthLink = page.getByRole('link', { name: 'Form Authentication' });
    await expect(formAuthLink).toBeVisible();
   
    const head = page.locator('.heading');
   
    await expect(head).toBeVisible();
    await page.close()
    
  });

  test('Locate elements on SauceDemo using role and CSS', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    
    const usernameField = page.getByRole('textbox', { name: /username/i });
    await expect(usernameField).toBeVisible();
    
    const loginButton = page.locator('[data-test="login-button"]');
    await expect(loginButton).toBeVisible();
   
    await expect(loginButton).toHaveAttribute('type', 'submit');
  });

});



// TEST 3: USER ACTIONS

// - Enter text into input field
// - Click button
// - Select dropdown value
// - Toggle checkbox
// - Validate action results



// =============================================================================
// TEST 3: USER ACTIONS
// =============================================================================

const { test, expect } = require('@playwright/test');
test.describe('Test 3: User Actions', () => {

  test('Enter text, click button, and validate on TodoMVC', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc/');
    
    const input = page.getByPlaceholder('What needs to be done?');
    await input.fill('Buy groceries');
    await input.press('Enter');
   
    const todoItem = page.locator('.todo-list li').filter({ hasText: 'Buy groceries' });
    await expect(todoItem).toBeVisible();
  });

  test('Toggle checkbox on TodoMVC', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc/');

    // Create a todo
    const input = page.getByPlaceholder('What needs to be done?');
    await input.fill('Read a book');
    await input.press('Enter');

    // Toggle the checkbox to mark as complete
    const toggle = page.locator('.todo-list li .toggle');
    await toggle.check();

    // Validate the item is marked completed
    const completedItem = page.locator('.todo-list li.completed');
    await expect(completedItem).toBeVisible();
  });

  test('Select dropdown value on The Internet', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dropdown');

    // Select dropdown option by value
    const dropdown = page.locator('#dropdown');
    await dropdown.selectOption({ value: '1' });

    // Validate selected option
    await expect(dropdown).toHaveValue('1');
  });

});

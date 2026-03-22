// =============================================================================
// test8.spec.js — TEST 8: COMPLEX UI HANDLING
// - Handle alert popup
// - Handle new tab/window
// - Validate expected behavior
// =============================================================================

const { test, expect } = require('@playwright/test');

test.describe('Test 8: Complex UI Handling', () => {

  test('Handle JS alert popup, validate result message', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    page.once('dialog', async (dialog) => {
      await dialog.accept();
    });

    await page.getByRole('button', { name: 'Click for JS Alert' }).click();

    await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
  });

  test('Handle new tab, validate heading in new window', async ({ page, context }) => {
    await page.goto('https://the-internet.herokuapp.com/windows');

    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      page.getByRole('link', { name: 'Click Here' }).click(),
    ]);

    await newPage.waitForLoadState();
    await expect(newPage.locator('h3')).toHaveText('New Window');
    await newPage.close();
  });

});
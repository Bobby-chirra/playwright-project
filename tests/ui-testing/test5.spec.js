// =============================================================================
// test5.spec.js — TEST 5: WAITS AND DYNAMIC CONTENT
// - Trigger dynamic loading
// - Wait for element to appear
// - Validate content after load
// =============================================================================

const { test, expect } = require('@playwright/test');

test.describe('Test 5: Waits and Dynamic Content', () => {

  test('The Internet — trigger load, wait for element, validate text', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');

    // Trigger dynamic loading
    await page.getByRole('button', { name: 'Start' }).click();

    // Wait for element to appear — no hard wait
    const finishText = page.locator('#finish h4');
    await expect(finishText).toBeVisible({ timeout: 15000 });

    // Validate content after load
    await expect(finishText).toHaveText('Hello World!');
  });

});
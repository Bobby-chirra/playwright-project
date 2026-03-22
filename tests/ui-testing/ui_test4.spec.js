// // =============================================================================
// // test4.spec.js — TEST 4: ASSERTIONS
// // Showcases: loggedInSaucePage fixture (pre-auth) from testSetup.js
// // =============================================================================

// const { test, expect } = require('../../fixtures/testSetup');

// test.describe('Test 4: Assertions', () => {

//   // fixture handles login automatically — showcases testSetup.js
//   test('SauceDemo — validate element visible, text, and URL after login', async ({ loggedInSaucePage }) => {

//     // Validate element is visible
//     await expect(loggedInSaucePage.page.locator('.title')).toBeVisible();

//     // Validate text content
//     await expect(loggedInSaucePage.page.locator('.title')).toHaveText('Products');

//     // Validate URL
//     await expect(loggedInSaucePage.page).toHaveURL(/inventory/);
//   });

//   // showcases saucePage fixture (not logged in)
//   test('SauceDemo — validate attribute values on login form', async ({ saucePage }) => {

//     // Validate input attribute
//     await expect(saucePage.usernameInput).toHaveAttribute('placeholder', 'Username');

//     // Validate button attribute
//     await expect(saucePage.loginButton).toHaveAttribute('type', 'submit');
//   });

//   test('The Internet — validate attribute value on login form', async ({ page }) => {
//     await page.goto('https://the-internet.herokuapp.com/login');

//     await expect(page.locator('#username')).toHaveAttribute('type', 'text');
//     await expect(page.locator('#password')).toHaveAttribute('type', 'password');
//   });

// });

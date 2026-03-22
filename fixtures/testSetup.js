// =============================================================================
// fixtures/testSetup.js — Reusable Fixtures (Basic)
// =============================================================================

const { test: base, expect } = require('@playwright/test');
const { SauceDemoPage } = require('../pages/appPages');

const test = base.extend({

  // Opens SauceDemo and returns page instance
  saucePage: async ({ page }, use) => {
    const saucePage = new SauceDemoPage(page);
    await saucePage.goto();
    await use(saucePage);
  },

  // Opens SauceDemo already logged in
  loggedInSaucePage: async ({ page }, use) => {
    const saucePage = new SauceDemoPage(page);
    await saucePage.goto();
    await saucePage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory/);
    await use(saucePage);
  },

});

module.exports = { test, expect };

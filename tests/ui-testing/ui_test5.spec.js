// // =============================================================================
// // test5.spec.js — TEST 5: WAITS AND DYNAMIC CONTENT
// // Showcases: TodoMVCPage.addTodo() from POM + todos from data.json
// // =============================================================================

// const { test, expect } = require('@playwright/test');
// const { TodoMVCPage } = require('../../pages/appPages');
// const testData = require('../../test-data/data.json');

// test.describe('Test 5: Waits and Dynamic Content', () => {

//   test('The Internet — trigger dynamic load, wait for element, validate text', async ({ page }) => {
//     await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');

//     await page.getByRole('button', { name: 'Start' }).click();

//     // No hard wait — Playwright auto-waits
//     const finish = page.locator('#finish h4');
//     await expect(finish).toBeVisible({ timeout: 15000 });
//     await expect(finish).toHaveText('Hello World!');
//   });

//   test('TodoMVC — add item via POM, wait for it to appear, validate content', async ({ page }) => {
//     const todoPage = new TodoMVCPage(page);
//     await todoPage.goto();

//     // POM method + item from data.json
//     const item = testData.todos[0];
//     await todoPage.addTodo(item);

//     // No hard wait — auto-waits on expect
//     await expect(todoPage.todoItems.first()).toBeVisible();
//     await expect(todoPage.todoItems.first()).toContainText(item);
//   });

// });
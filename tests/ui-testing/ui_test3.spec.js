// // =============================================================================
// // test3.spec.js — TEST 3: USER ACTIONS
// // Showcases: TodoMVCPage.addTodo() from POM + todos array from data.json
// // =============================================================================

// const { test, expect } = require('@playwright/test');
// const { TodoMVCPage } = require('../../pages/appPages');
// const testData = require('../../test-data/data.json');

// test.describe('Test 3: User Actions', () => {

//   test('TodoMVC — enter text, click button, validate item added', async ({ page }) => {
//     const todoPage = new TodoMVCPage(page);
//     await todoPage.goto();

//     // POM method + item from data.json
//     const item = testData.todos[0];
//     await todoPage.addTodo(item);

//     await expect(todoPage.todoItems.first()).toContainText(item);
//   });

//   test('The Internet — select dropdown value, validate selection', async ({ page }) => {
//     await page.goto('https://the-internet.herokuapp.com/dropdown');

//     const dropdown = page.locator('#dropdown');
//     await dropdown.selectOption({ value: '1' });
//     await expect(dropdown).toHaveValue('1');
//   });

//   test('TodoMVC — add multiple items from data.json, validate count', async ({ page }) => {
//     const todoPage = new TodoMVCPage(page);
//     await todoPage.goto();

//     // Loop through todos from data.json using POM addTodo()
//     for (const item of testData.todos) {
//       await todoPage.addTodo(item);
//     }

//     await expect(todoPage.todoItems).toHaveCount(testData.todos.length);
//   });

// });
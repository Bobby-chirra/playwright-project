// =============================================================================
// pages/appPages.js — Page Object Model (Basic)
// =============================================================================

const { expect } = require('@playwright/test');

class SauceDemoPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton   = page.locator('[data-test="login-button"]');
    this.errorMessage  = page.locator('[data-test="error"]');
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}

class TodoMVCPage {
  constructor(page) {
    this.page      = page;
    this.todoInput = page.getByPlaceholder('What needs to be done?');
    this.todoItems = page.locator('.todo-list li');
  }

  async goto() {
    await this.page.goto('https://demo.playwright.dev/todomvc/');
  }

  async addTodo(text) {
    await this.todoInput.fill(text);
    await this.todoInput.press('Enter');
  }
}

module.exports = { SauceDemoPage, TodoMVCPage };

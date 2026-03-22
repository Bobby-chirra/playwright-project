# Playwright Mini Project

A complete Playwright automation project covering **UI Testing**, **API Testing**, and **End-to-End Testing** with Page Object Model, Fixtures, and Data-Driven testing.

---

## Project Structure

```
playwright-mini/
│
├── tests/
│   ├── ui/
│   │   ├── test1.spec.js   — Page Load Validation
│   │   ├── test2.spec.js   — Locators Validation
│   │   ├── test3.spec.js   — User Actions
│   │   ├── test4.spec.js   — Assertions
│   │   ├── test5.spec.js   — Waits & Dynamic Content
│   │   ├── test6.spec.js   — Login Flow
│   │   ├── test7.spec.js   — Negative Login
│   │   ├── test8.spec.js   — Complex UI Handling
│   │   ├── test9.spec.js   — Data-Driven UI Tests
│   │   └── test10.spec.js  — Network Validation
│   │
│   ├── api/
│   │   ├── test1.spec.js   — GET Request
│   │   ├── test2.spec.js   — POST Request
│   │   ├── test3.spec.js   — PUT / PATCH Request
│   │   ├── test4.spec.js   — DELETE Request
│   │   ├── test5.spec.js   — Query Parameters
│   │   ├── test6.spec.js   — Response Validation
│   │   ├── test7.spec.js   — Negative API Tests
│   │   ├── test8.spec.js   — API Chaining
│   │   ├── test9.spec.js   — Data-Driven API Tests
│   │   └── test10.spec.js  — Performance Check
│   │
│   └── e2e/
│       ├── e2e1.spec.js    — Complete User Flow
│       └── e2e2.spec.js    — Negative End-to-End Flow
│
├── pages/
│   └── appPages.js         — Page Object Model
│
├── fixtures/
│   └── testSetup.js        — Reusable Fixtures
│
├── test-data/
│   └── data.json           — Centralized Test Data
│
└── README.md
```

---

## URLs Under Test

| Category | URL |
|---|---|
| UI / E2E | https://www.saucedemo.com/ |
| UI / E2E | https://the-internet.herokuapp.com/ |
| UI / E2E | https://demo.playwright.dev/todomvc/ |
| API | https://jsonplaceholder.typicode.com |
| API | https://reqres.in |
| API | https://dummyjson.com |

---

## Test File Descriptions

### UI Tests (`tests/ui/`)

| File | What It Validates |
|---|---|
| `test1.spec.js` | Page titles and main headings load correctly on all 3 apps |
| `test2.spec.js` | Elements located correctly by text, role, and CSS selectors |
| `test3.spec.js` | Text input, button clicks, dropdown selection, checkbox toggle |
| `test4.spec.js` | Element visibility, text content, URL changes, attribute values |
| `test5.spec.js` | Dynamic content loads after trigger; waits without hard delays |
| `test6.spec.js` | Valid login succeeds and redirects to correct page |
| `test7.spec.js` | Invalid credentials show correct error messages |
| `test8.spec.js` | Alert popups accepted, iframe text entered, new tab validated |
| `test9.spec.js` | Multiple credential sets from data.json tested against login form |
| `test10.spec.js` | Network requests triggered on UI action; response status validated |

### API Tests (`tests/api/`)

| File | What It Validates |
|---|---|
| `test1.spec.js` | GET requests return 200 with correct structure and fields |
| `test2.spec.js` | POST requests create resources; response echoes sent payload |
| `test3.spec.js` | PUT replaces resource fully; PATCH updates only specified fields |
| `test4.spec.js` | DELETE returns correct status (200/204) and deletion confirmed |
| `test5.spec.js` | Query params filter, paginate, search, and limit results correctly |
| `test6.spec.js` | Status code, Content-Type header, JSON structure, and data types |
| `test7.spec.js` | Invalid endpoints return 404; missing fields return 400 with error |
| `test8.spec.js` | Response data from one request is used as input to the next |
| `test9.spec.js` | Multiple IDs from data.json each return valid structured responses |
| `test10.spec.js` | Response times measured and asserted to be under 3000ms |

### E2E Tests (`tests/e2e/`)

| File | What It Validates |
|---|---|
| `e2e1.spec.js` | Full user journey: login → add to cart → checkout → order confirmed |
| `e2e2.spec.js` | Invalid login blocked; error shown; protected pages inaccessible |

---

## Page Object Model (`pages/appPages.js`)

Contains three classes with reusable methods:

**`SauceDemoPage`**
- `goto()` — Navigate to SauceDemo
- `login(username, password)` — Fill and submit login form
- `loginWithValidCredentials(credentials)` — Login using data object
- `addToCart(productId)` — Add product by data-test ID
- `openCart()` — Click cart icon
- `fillCheckoutInfo(info)` — Fill checkout form fields
- `completeCheckout()` — Click Finish button

**`TheInternetPage`**
- `gotoLogin()` — Navigate to login page
- `goto(path)` — Navigate to any sub-path
- `login(username, password)` — Fill and submit login
- `loginWithCredentials(credentials)` — Login using data object
- `logout()` — Click logout link

**`TodoMVCPage`**
- `goto()` — Navigate to TodoMVC
- `addTodo(text)` — Type and submit a todo
- `addMultipleTodos(items)` — Add array of todos
- `toggleTodo(index)` — Mark todo complete by index
- `filterByActive()` / `filterByCompleted()` / `filterByAll()` — Filter controls
- `clearCompletedTodos()` — Clear all completed items

---

## Fixtures (`fixtures/testSetup.js`)

| Fixture | What It Provides |
|---|---|
| `saucePage` | SauceDemoPage instance with app open |
| `loggedInSaucePage` | SauceDemoPage already authenticated |
| `internetPage` | TheInternetPage with homepage open |
| `loggedInInternetPage` | TheInternetPage already authenticated |
| `todoPage` | TodoMVCPage with app open |
| `testData` | Full data.json object injected into test |
| `apiHeaders` | Pre-built headers including Reqres API key |

Usage in tests:
```js
const { test, expect } = require('../../fixtures/testSetup');

test('example', async ({ loggedInSaucePage, testData }) => {
  // loggedInSaucePage is already logged in
  // testData.saucedemo.checkoutInfo has form data
});
```

---

## Test Data (`test-data/data.json`)

| Key | Contents |
|---|---|
| `saucedemo.validCredentials` | `standard_user / secret_sauce` |
| `saucedemo.invalidCredentials` | 4 invalid credential sets with expected errors |
| `saucedemo.checkoutInfo` | First name, last name, postal code |
| `theInternet.validCredentials` | `tomsmith / SuperSecretPassword!` |
| `theInternet.invalidCredentials` | Wrong credentials with expected error |
| `todos.validItems` | 3 valid todo strings |
| `todos.invalidItems` | Empty string and whitespace |
| `jsonplaceholder.postIds` | `[1, 2, 5, 10, 50]` |
| `reqres.userIds` | `[1, 2, 3, 4, 5, 6]` |
| `dummyjson.productIds` | `[1, 3, 7, 15, 20]` |
| `performance.thresholdMs` | `3000` |

---

## Setup & Installation

```bash
# 1. Install dependencies
npm init -y
npm install @playwright/test

# 2. Install browsers
npx playwright install

# 3. Run all tests
npx playwright test

# 4. Run by category
npx playwright test tests/ui/
npx playwright test tests/api/
npx playwright test tests/e2e/

# 5. Run a single file
npx playwright test tests/ui/test1.spec.js

# 6. Run headed (see browser)
npx playwright test tests/ui/ --headed

# 7. Run with HTML report
npx playwright test --reporter=html
npx playwright show-report
```

---

## Key Concepts Demonstrated

| Concept | Where |
|---|---|
| UI Automation | `tests/ui/` |
| API Automation | `tests/api/` |
| Assertions | All test files |
| Locators (text, role, CSS) | `ui/test2.spec.js` |
| User Actions | `ui/test3.spec.js` |
| Waits (no hard waits) | `ui/test5.spec.js` |
| Negative Testing | `ui/test7.spec.js`, `api/test7.spec.js`, `e2e/e2e2.spec.js` |
| Data-Driven Testing | `ui/test9.spec.js`, `api/test9.spec.js` |
| API Chaining | `api/test8.spec.js` |
| Performance Checks | `api/test10.spec.js` |
| Page Object Model | `pages/appPages.js` |
| Fixtures | `fixtures/testSetup.js` |

---

## Notes

- Reqres API requires the header `x-api-key: reqres-free-v1` on all requests
- No `page.waitForTimeout()` (hard waits) are used anywhere — all waits use Playwright's built-in auto-waiting and `expect(...).toBeVisible()`
- All tests are independent and do not share state between runs

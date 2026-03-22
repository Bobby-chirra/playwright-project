to create a 
1. Open Command Prompt
Press Windows + R, type cmd, and press Enter

Or search "cmd" in Windows search

2. Navigate to Your Project Folder
cmd
cd C:\Users\Bobby\Desktop\random\web\cubic\playwright\p-p
3. Initialize npm Project (Already Done)
cmd
npm init -y
4. Install Playwright
cmd
npm install playwright
5. Install Playwright Browsers
cmd
npx playwright install
6. Install Playwright Test Runner (Optional but Recommended)
cmd
npm install @playwright/test
7. Update package.json
Open package.json in Notepad or any text editor and replace with:

json
{
  "name": "playwright",
  "version": "1.0.0",
  "description": "Playwright automation project",
  "main": "script.js",
  "scripts": {
    "test": "playwright test",
    "test:headed": "playwright test --headed",
    "test:debug": "playwright test --debug",
    "codegen": "playwright codegen",
    "report": "playwright show-report"
  },
  "keywords": [],
  "author": "",
  "license": "ISC"
}
8. Create Playwright Configuration File
Create a new file playwright.config.js:

cmd
notepad playwright.config.js

Copy and paste this:
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  retries: 0,
  use: {
    headless: false,
    viewport: { width: 1280, height: 720 },
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});

9. Create Tests Folder
cmd
mkdir tests
10. Create Your First Test
cmd
notepad tests\example.spec.js

11. Run Your Tests
cmd
npm test

Or run with visible browser:
cmd
npm run test:headed

Quick One-Liner Setup (Alternative)

cd C:<folder path>
npx create-playwright@latest playwright-project
cd playwright-project
npm test

//to have test files in your specified folder,change it in playwright.config.js



# Option A — reduce workers (safest)
npx playwright test --workers=2

# Option B — run only chromium + firefox (skip webkit)
npx playwright test --project=chromium --project=firefox

# Option C — add to playwright.config.js
projects: [
  { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  { name: 'firefox',  use: { ...devices['Desktop Firefox'] } },
  // remove webkit entirely
]


**Headed mode** — opens the browser so you can see it running:

```bash
npx playwright test --headed
```

**Debug mode** — opens Playwright Inspector, lets you step through each action:

```bash
npx playwright test --debug
```

**Both together:**
```bash
npx playwright test --headed --debug
```

**Run a specific file in debug:**
```bash
npx playwright test tests/ui-testing/test6.spec.js --debug
```

---

**Other useful modes:**

```bash
# Slow down execution so you can follow along (ms)
npx playwright test --headed --slow-mo=1000

# Open UI mode — interactive test runner with timeline
npx playwright test --ui

# Run and open HTML report after
npx playwright test --reporter=html
npx playwright show-report
```

**Tip:** For debugging a specific failing test, `--ui` mode is the most useful — it shows a full timeline, screenshots, network requests, and lets you re-run individual tests with one click.
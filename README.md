# SauceDemo Test Cases and Playwright Automation

A QA automation project that documents and automates test cases for [SauceDemo](https://www.saucedemo.com/), a public demo e-commerce website built for practicing software testing and test automation.

The project includes manual test cases and their automated implementation using Playwright with JavaScript.

## Project Overview

The project is organized into three versions, each demonstrating a different approach to structuring and managing Playwright tests.

### V1 – Page Object Model (POM)

The first version contains the initial automated test suite, covering the main functionalities of the SauceDemo website.

- Implements the Page Object Model (POM) design pattern.
- Separates page elements and interactions into reusable page classes.
- Organizes tests by functionality.
- Covers the test cases documented in the project.

### V2 – Fixtures

The second version introduces Playwright fixtures to improve test setup and reusability.

- Introduces custom fixtures for login and inventory.
- Uses fixtures to initialize and share page objects across tests.
- Reduces repeated setup code in individual test files.
- Demonstrates a more reusable test architecture.

### V3 – Storage State and Authentication

The third version introduces authentication management using Playwright's `storageState`.

- Implements a separate authentication setup.
- Uses `auth.setup.js` to establish an authenticated session.
- Saves authentication state for reuse across tests.
- Uses the saved authentication state to avoid repeating the login process before every test.
- Keeps authentication-related files within the V3 test structure.

These three versions demonstrate the evolution of the test architecture and different approaches to managing test setup and authentication.

## Additional Practice Tests

Alongside the main SauceDemo test suite, the project includes additional standalone tests to explore other Playwright capabilities.

These tests are not part of the main SauceDemo test cases but provide practical experience with additional browser automation features.

- **File Upload:** A standalone test exploring Playwright's file upload functionality using a demo upload page.
- **Network Logging:** Tests exploring how to monitor and log network requests and responses during browser interactions.

These exercises provide additional hands-on practice with Playwright beyond the main application test scenarios.

## What Is Covered

| Area | What Is Tested |
|---|---|
| Login | Valid login, locked-out user, empty fields, incorrect credentials, case sensitivity, error banner handling, password masking, direct URL access without authentication |
| Inventory | Product listing, sorting by name and price, product details, adding and removing items |
| Cart | Viewing and removing items, continuing shopping, cart badge count |
| Checkout | Complete purchase flow, required-field validation, cancel actions, order totals (item total, 8% tax, total) |
| Menu, Logout and Session | Side menu navigation, logout, browser back button after logout, reset app state, session-related behavior |

Each test case has a unique ID (e.g., `TC-L01` for login and `TC-CH01` for checkout), along with test steps and expected results.

The complete list of manual test cases is available in [TEST_CASES.md](TEST_CASES.md).

## Project Structure

```text
Playwright-saucedemo-automation/
│
├── Fixtures/
│   ├── InventoryFixture.js
│   └── LoginFixture.js
│
├── pages/
│   ├── cart.js
│   ├── checkout.js
│   ├── inventory.js
│   └── login.js
│
├── tests/
│   │
│   ├── other-tests/
│   │   ├── fileUpload.spec.js
│   │   └── network.spec.js
│   │
│   ├── tests-v1/
│   │   ├── downloads/
│   │   ├── cart.spec.js
│   │   ├── checkout.spec.js
│   │   ├── inventory.spec.js
│   │   ├── login.spec.js
│   │   └── menu.spec.js
│   │
│   ├── tests-v2-withFixtures/
│   │   ├── downloads/
│   │   ├── cart2.spec.js
│   │   ├── checkout2.spec.js
│   │   ├── inventory2.spec.js
│   │   └── menu2.spec.js
│   │
│   └── tests-v3-withStorageState/
│       ├── .authentication/
│       ├── downloads/
│       ├── auth.setup.js
│       ├── cart3.spec.js
│       ├── checkout3.spec.js
│       ├── inventory3.spec.js
│       └── menu3.spec.js
│
├── playwright.config.js
├── package.json
├── package-lock.json
├── README.md
├── TEST_CASES.md
└── Test Document.docx
```

## Test Data

SauceDemo provides public demo accounts. Both accounts use the password `secret_sauce`.

| Username | Behavior |
|---|---|
| `standard_user` | Normal account |
| `locked_out_user` | Login is blocked with a locked-out error |

## Tech Stack

- [Playwright](https://playwright.dev/) – Test automation framework
- JavaScript – Programming language
- Node.js – Runtime environment
- Page Object Model (POM) – Test architecture
- Playwright Fixtures – Reusable test setup
- Playwright `storageState` – Authentication state management
- File Upload Handling
- Network Request and Response Monitoring

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Lubnas-git/Playwright_Demo.git
cd Playwright_Demo
```

### 2. Install dependencies

```bash
npm install
```

### 3. Install Playwright browsers

```bash
npx playwright install
```

### 4. Run the tests

Run all tests:

```bash
npx playwright test
```

Run a specific version:

```bash
npx playwright test tests/tests-v1/
```

```bash
npx playwright test tests/tests-v2-withFixtures/
```

```bash
npx playwright test tests/tests-v3-withStorageState/ --project=StorageState-Chromium
```

Run a specific test file:

```bash
npx playwright test tests/tests-v1/login.spec.js
```

Run tests with the browser visible:

```bash
npx playwright test --headed
```

Open the HTML report:

```bash
npx playwright show-report
```

## Notes

- The 8% tax rate is observed behavior of the website, not a documented business requirement.
- SauceDemo is a public demo website, so test execution depends on the website remaining available and its functionality staying unchanged.
- The three versions represent different approaches to organizing and managing Playwright tests.

## Author

Lubna Araman
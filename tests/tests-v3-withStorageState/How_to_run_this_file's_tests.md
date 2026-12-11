# Tests Using Storage State (V3)

## Overview

This folder contains the third version of the SauceDemo automation tests, which uses **Playwright Storage State** to handle authentication.

Unlike V1 and V2, which perform login through their respective test setups or fixtures, V3 uses a previously saved authentication state. This allows tests to start with an authenticated session without repeating the login steps before every test.

## Project Configuration

The Storage State tests are configured as separate Playwright projects in the root `playwright.config.js` file.

There are four related projects:

- **Setup** – Runs `auth.setup.js`, logs in to SauceDemo, and saves the authentication state in `.authenication/user.json`.
- **StorageState-Chromium** – Runs the V3 tests using Chromium.
- **StorageState-Firefox** – Runs the V3 tests using Firefox.
- **StorageState-WebKit** – Runs the V3 tests using WebKit.

The three browser projects depend on the `Setup` project. This ensures that the authentication state is generated before the tests run.

Each browser project uses the saved `user.json` file through the `storageState` configuration.

**Important:** The original Chromium project excludes the V2 and V3 folders using `testIgnore` in `playwright.config.js`. This prevents the original project from accidentally running these tests without their intended configuration.

## How to Run the Tests

Run all V3 Storage State tests across all three browsers:

```bash
npx playwright test --project=StorageState-Chromium --project=StorageState-Firefox --project=StorageState-WebKit
```

Run V3 tests on Chromium only:

```bash
npx playwright test --project=StorageState-Chromium
```

Run V3 tests on Firefox only:

```bash
npx playwright test --project=StorageState-Firefox
```

Run V3 tests on WebKit only:

```bash
npx playwright test --project=StorageState-WebKit
```

Run a specific test file on Chromium:

```bash
npx playwright test tests/tests-v3-withStorageState/inventory3.spec.js --project=StorageState-Chromium
```

Run a specific test using its title:

```bash
npx playwright test --project=StorageState-Chromium --grep "test title"
```

## Important Notes

- You do not need to run `auth.setup.js` manually. Playwright runs it automatically through the project dependency.
- The authentication state is stored in `.authenication/user.json`.
- Storage State saves authentication
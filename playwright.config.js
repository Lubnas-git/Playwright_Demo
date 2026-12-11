// @ts-check
import { defineConfig, devices } from '@playwright/test';
const path = require('path');
/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  //retries: process.env.CI ? 2 : 0,
  /* Trying local retires */
  //retries: 2,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: 'https://www.saucedemo.com/',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    //screenshot: 'only-on-failure',
    //video: 'retain-on-failure',
    launchOptions: {
      slowMo: 300
    },
    timeout: 90_000,
  },

  /* Configure projects for major browsers */
  projects: [
    {
      // Authentication setup
      name: 'Setup',
      testDir: './tests/tests-v3-withStorageState',
      testMatch: '**/auth.setup.js',
      use: {
        ...devices['Desktop Chrome']
      }
    },
    // Chromium
    {
      name: 'StorageState-Chromium',
      testDir: './tests/tests-v3-withStorageState',
      testMatch: '**/*.spec.js',
      dependencies: ['Setup'],
      use: {
        ...devices['Desktop Chrome'],
        storageState: path.join(
          __dirname,
          'tests/tests-v3-withStorageState/.authenication/user.json'
        )
      }
    },

    // Firefox
    {
      name: 'StorageState-Firefox',
      testDir: './tests/tests-v3-withStorageState',
      testMatch: '**/*.spec.js',
      dependencies: ['Setup'],
      use: {
        ...devices['Desktop Firefox'],
        storageState: path.join(
          __dirname,
          'tests/tests-v3-withStorageState/.authenication/user.json'
        )
      }
    },

    // WebKit
    {
      name: 'StorageState-WebKit',
      testDir: './tests/tests-v3-withStorageState',
      testMatch: '**/*.spec.js',
      dependencies: ['Setup'],
      use: {
        ...devices['Desktop Safari'],
        storageState: path.join(
          __dirname,
          'tests/tests-v3-withStorageState/.authenication/user.json'
        )
      }
    },
    {
      name: 'chromium',
      testIgnore: [
        '**/tests-v3-withStorageState/**'
      ],
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      testIgnore: [
         '**/tests-v3-withStorageState/**'
      ],
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      testIgnore: [
         '**/tests-v3-withStorageState/**'
      ],
      use: { ...devices['Desktop Safari'] },
    },

    /* Test against mobile viewports. */
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 12'] },
    },


    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});


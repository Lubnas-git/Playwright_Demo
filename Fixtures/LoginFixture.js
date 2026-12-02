const { LoginPage } = require('../pages/login');
const { test: base, expect } = require('@playwright/test');

exports.test = base.extend({

    LoggedInPage: async ({ page }, use) => {

        const login = new LoginPage(page);

        await login.completeLogin();

        await use(page);
    }
});

exports.expect = expect;
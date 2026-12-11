import {test, expect} from "@playwright/test";
import { LoginPage } from '../../pages/login';
const path = require ('path');

test("Setting up", async ({page})=>{
    const authFile = path.join(__dirname, '.authenication/user.json');

    const login = new LoginPage(page);
    await login.completeLogin();

    await page.context().storageState({ path: authFile });
});
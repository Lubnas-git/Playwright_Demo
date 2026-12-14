import {test, expect} from '@playwright/test';
import { LoginPage } from '../../pages/login';

//Applying Network request/response logging.
test('TC-Network - Log traffic during inventory load', async ({page})=> {
    page.on('request', (request) => {
        console.log('REQ >> ', request.method(), request.url());
    });
    page.on('response', (response) =>{
         console.log('RES >> ', response.status(), response.url());
    });
    await page.goto('/');
    const login = new LoginPage(page);
    login.completeLogin()
    await expect(page).toHaveURL(/inventory\.html/);

});
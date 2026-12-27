// @ts-check

import { test, expect } from'@playwright/test';
import {LoginPage} from '../.pages/Loginpage/loginPage.js';
import { readLoginData } from '../.data/readLoginData.js';

test.beforeEach(async({page})=>{
 const loginPage = new LoginPage(page);
 await loginPage.gotoLoginPage();
})


test('login rejects invalid username and password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dialogPromise = page.waitForEvent('dialog');
    await loginPage.login('11', '322');
    const dialog = await dialogPromise;
    await expect(dialog.type()).toBe('alert');
    await expect(dialog.message()).toBe('Wrong password.');
    await dialog.dismiss();

});


test('login modal opens and accepts credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const { username, password } = await readLoginData();

   // await loginPage.gotoLoginPage();
    await loginPage.login(username, password);

    await expect(loginPage.loginModal).toBeVisible();
    await expect(loginPage.username).toBeVisible();
    await expect(loginPage.password).toBeVisible();
    
    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.username).toHaveValue(username);
    await expect(loginPage.password).toHaveValue(password);

    // await loginPage.closeLoginModal();
    // await expect(loginPage.loginModal).toBeHidden();
});

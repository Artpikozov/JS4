import { test, expect } from '@playwright/test';
import {App} from '../src/pageV3/app.page';
import {UserBuilder} from '../src/helpers/builders/index';

test.describe('Регистрация', () => {
   // test.beforeEach( async ({ page }) => {
    //    await page.goto(URL);
    //});
    test.only("регистрация buldre", async ({ page }) => {


        const user = new UserBuilder()
            .addEmail()
            .addPassword()
            .addName()
            .generate();

        let app = new App(page);
        await app.basePage.open()

        await app.main.openMain();
        await app.register.register(user);
        //await app.globalfeed.gotoRegister();
        await expect(app.globalFeedPage.yourfeedEmptyText).toContainText('Email alredy exists.. try logging in');
    });
});
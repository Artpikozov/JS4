import { test} from '@playwright/test';
import {BasePage} from './basePage';

export class MainPage extends BasePage {
    constructor(page) {
        super(page);

        this.signUpButton = page.getByRole('link',{name: 'Sign up'});
        this.loginLink = page.getByRole('link',{name: 'Login'});
    }

    async openMain() {
        return await test.step(`переход на страницу`, async (step)=>{
            await this.signUpButton.click();
        });
    }
}
import {BasePage} from "./basePage";

export class GlobalFeedPage extends BasePage {
    constructor(page) {
        super(page);
        this.signUpButton = page.getByRole('link',{name: 'Sign up'});
        this.loginLink = page.getByRole('link',{name: 'Login'});
        this.yourfeedEmptyText = page.locator(hasText = 'Articles not available.');

    }

    async gotoRegister(){
        await  this.signUpButton.click();
    }
}
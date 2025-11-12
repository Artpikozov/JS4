import {GlobalFeedPage, MainPage, RegisterPage, BasePage} from './index'

export class App{
    constructor(page){
        this.page = page;
        this.main = new MainPage(page);
        this.register = new RegisterPage(page);
        this.basePage = new BasePage(page);
        this.globalFeedPage = new GlobalFeedPage(page);
    }
}
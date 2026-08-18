import { Locator, Page } from '@playwright/test';

export class LoginPageLocators {

    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator

    constructor(page: Page){

        this.username = page.getByPlaceholder('Username');
        this.password = page.getByPlaceholder('Password');
        this.loginButton = page.locator('//input[@value="Login"]');
    }

}
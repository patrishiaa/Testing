import { Page } from "@playwright/test";
import { BasePage } from "../core/basepage";
import { LoginPageLocators } from "../locator/loginPage_locators";

export class LoginPage extends BasePage {

    private readonly locator: LoginPageLocators

    constructor (page: Page) {
        super(page);
        this.locator = new LoginPageLocators (page)
    }

    async inputUsername(value: string) {
        await this.fillText(this.locator.username, value);

    }
    async inputPassword(value: string) {
        await this.fillText(this.locator.password, value);
    }

    async clickLoginButton() {
        await this.clickButton(this.locator.loginButton);
    }

}
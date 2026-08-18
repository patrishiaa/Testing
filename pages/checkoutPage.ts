import { Page } from "@playwright/test";
import { BasePage } from "../core/basepage";
import { CheckoutPageLocators } from "../locator/checkoutPage_locators";


export class CheckoutPage extends BasePage {

    private readonly locator: CheckoutPageLocators

    constructor (page: Page) {
        super(page);
        this.locator = new CheckoutPageLocators (page)
    }

    async checkoutButton() {
        await this.clickButton(this.locator.checkoutButton);
    }

    async inputFirstName(value: string) {
        await this.fillText(this.locator.firstName, value);
    }

    async inputLastName(value: string) {
        await this.fillText(this.locator.lastName, value);
    }

    async inputZipCode(value: string) {
        await this.fillText(this.locator.zipCode, value);
    }
    
    async clickContinueButton() {
        await this.clickButton(this.locator.continueButton);
    }

    async clickFinishButton() {
        await this.clickButton(this.locator.finishButton);
    }

    async validateHeader(value: string) {
        await this.expectHeader(this.locator.header, value);
    }
}
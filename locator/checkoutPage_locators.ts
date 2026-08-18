import { Locator, Page } from '@playwright/test';

export class CheckoutPageLocators {

    readonly checkoutButton: Locator;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly zipCode: Locator;
    readonly continueButton: Locator;
    readonly finishButton: Locator;
    readonly header: Locator;


    constructor(page: Page){
  

        this.checkoutButton = page.locator('//button[@id="checkout"]');
        this.firstName = page.getByPlaceholder('First Name');
        this.lastName = page.getByPlaceholder('Last Name');
        this.zipCode = page.getByPlaceholder('Zip/Postal Code');
        this.continueButton = page.locator('//input[@id="continue"]');
        this.finishButton = page.locator('//button[text()="Finish"]');
        this.header = page.locator('//h2[@class="complete-header"]');
    }

}
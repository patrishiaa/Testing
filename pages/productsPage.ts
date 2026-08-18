import { Page } from "@playwright/test";
import { BasePage } from "../core/basepage";
import { ProductPageLocators } from "../locator/productsPages_locators";


export class ProductsPage extends BasePage {

private readonly locator: ProductPageLocators

    constructor (page: Page) {
        super(page);
        this.locator = new ProductPageLocators(page);
    }

    async validatePageTitle() {
        await this.expectTitle(this.locator.title);
    }
    
    async clickAddButton() {
        await this.clickButton(this.locator.addToCartButton);
    }

    async clickCartButton() {
        await this.clickButton(this.locator.cartButton);
    }
}
import { Locator, Page } from '@playwright/test';

export class ProductPageLocators {

    readonly title: Locator;
    readonly addToCartButton: Locator;
    readonly cartButton: Locator;


    constructor(page: Page){

        this.title = page.locator('//span[@class="title"]');
        this.addToCartButton = page.locator('//button[@id="add-to-cart-sauce-labs-backpack"]');
        this.cartButton = page.locator('//a[@class="shopping_cart_link"]');
    }

}
import { expect, Locator, Page } from '@playwright/test';

export class BasePage {
    protected page: Page;
    
    constructor (page: Page) {
        this.page = page;
    }

    async fillText(locator: Locator, value: string) {
        await locator.fill(value)
    }

    async clickButton (locator: Locator) {
        await locator.click();
    }

    async expectTitle(locator: Locator){
        await locator.isVisible();
    }

    async expectHeader(locator: Locator, value: string){
        await expect(locator).toHaveText(value);
    }
}
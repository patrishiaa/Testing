import { test } from '@playwright/test'

test('SwagLabs', async ({page}) => {
    await page.goto('https://www.saucedemo.com/');

    //Login
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.locator('//input[@id="login-button"]').click();

    //Dashboard
    await page.getByText('Product');

    //Add to Cart
    await page.locator('//button[@id="add-to-cart-sauce-labs-backpack"]').click();

    /*
    const cartButtons = page.locator('//button[contains(@id,"add-to-cart")]');
    const count = await cartButtons.count();

    for (let i = 0; i < count; i++) {
        await cartButtons.nth(i).click();
    }
        */


    /*
    await page.locator('//a[@class="shopping_cart_link"]').click()
    await page.locator('//button[@id="checkout"]').click();

    //Fill out form
    await page.getByPlaceholder('First Name').fill('Sample FName');
    await page.getByPlaceholder('Last Name').fill('Sample LName');
    await page.getByPlaceholder('Zip/Postal Code').fill('1234');
    await page.locator('//input[@id="continue"]').click();
*/
    await page.waitForTimeout(5000);
   

});
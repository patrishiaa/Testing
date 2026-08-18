import { test } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { ProductsPage } from '../pages/productsPage';
import { ProductPageLocators } from '../locator/productsPages_locators';
import { CheckoutPageLocators } from '../locator/checkoutPage_locators';
import { CheckoutPage } from '../pages/checkoutPage';
import tc1 from '../testdata/tc1.json';

test('Login', async ({page}) => {
    const loginpage = new LoginPage(page);
    const productspage = new ProductsPage(page);
    const productpagelocator = new ProductPageLocators(page);
    const checkoutlocators = new CheckoutPageLocators(page);
    const checkoutpage = new CheckoutPage(page);

    await page.goto('https://www.saucedemo.com/');
    await loginpage.inputUsername(tc1.tc1s.username);
    await loginpage.inputPassword(tc1.tc1s.password);
    await loginpage.clickLoginButton();

    //Products
    await productspage.expectTitle(productpagelocator.title);
    await productspage.clickAddButton(productpagelocator.addToCartButton);

    //Add to cart
    await productspage.clickCartButton(productpagelocator.cartButton);

    //Checkout
    await checkoutpage.checkoutButton(checkoutlocators.checkoutButton);

    //Fill out forms
    await checkoutpage.inputFirstName(checkoutlocators.firstName, "Jane");
    await checkoutpage.inputLastName(checkoutlocators.lastName, "Doe");
    await checkoutpage.inputZipCode(checkoutlocators.zipCode, "1234");
    await checkoutpage.clickContinueButton(checkoutlocators.continueButton);

    //Finish
    await checkoutpage.clickFinishButton(checkoutlocators.finishButton);
    
    //Thank you
    await checkoutpage.validateHeader(checkoutlocators.header, "Thank you for your order!")
    await page.waitForTimeout(5000);


});
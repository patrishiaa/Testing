import { test } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { ProductsPage } from '../pages/productsPage';
import { CheckoutPage } from '../pages/checkoutPage';
import tc1 from '../testdata/tc1.json';

test('Login', async ({page}) => {
    const loginpage = new LoginPage(page);
    const productspage = new ProductsPage(page);
    const checkoutpage = new CheckoutPage(page);

    await page.goto('https://www.saucedemo.com/');
    await loginpage.inputUsername(tc1.login.username);
    await loginpage.inputPassword(tc1.login.password);
    await loginpage.clickLoginButton();

    //Products
    await productspage.validatePageTitle();
    await productspage.clickAddButton();

    //Add to cart
    await productspage.clickCartButton();

    //Checkout
    await checkoutpage.checkoutButton();

    //Fill out forms
    await checkoutpage.inputFirstName(tc1.user.firstName);
    await checkoutpage.inputLastName(tc1.user.lastName);
    await checkoutpage.inputZipCode(tc1.user.zip);
    await checkoutpage.clickContinueButton();

    //Finish
    await checkoutpage.clickFinishButton();
    
    //Thank you
    await checkoutpage.validateHeader("Thank you for your order!")
    await page.waitForTimeout(5000);


});
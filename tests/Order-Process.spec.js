const {test, expect} = require('@playwright/test');

test("Should process order succesfully in swag labs", async ({page}) =>{

    await page.goto("https://www.saucedemo.com/");

    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await page.locator("#login-button").click();

    await page.waitForTimeout(2000);

    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await page.locator('.shopping_cart_container').click();

    await page.locator('#checkout').click();

    await page.waitForTimeout(2000);


    await page.locator('#first-name').fill("John");
    await page.locator('#last-name').fill("Doe");
    await page.locator('#postal-code').fill ("300450");

    await page.waitForTimeout(2000);

    await page.locator('#continue').click();

    await page.locator('#finish').click();
 
    await page.waitForTimeout(2000);

    //Assertion

    const completeHeader = await page.locator('.complete-header');
    await expect (completeHeader).toHaveText('Thank you for your order!');


//npx playwright test tests/Order-Process.spec.js --project=chromium --headed
    


})
const {test, expect} = require('@playwright/test');

test("Should verify product details in cart and complete order", async ({page}) => {


    await page.goto("https://www.saucedemo.com/");

    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await page.locator("#login-button").click();

    await page.waitForTimeout(2000);

    //Add product to cart

    await page.locator('#add-to-cart-sauce-labs-backpack').click();

    // VERIFICATION 1: verify that show the "1" in the cart icon

    const cartBadge = await page.locator('.shopping_cart_badge');
    await expect(cartBadge).toHaveText('1');

    // Go to cart

    await page.locator('.shopping_cart_container').click();

    // VERIFICATION 2: verify that the correct product  name and price are in the cart

    const productName = await page.locator('.inventory_item_name');
    const productPrice = await page.locator('.inventory_item_price');

    await expect(productName).toHaveText('Sauce Labs Backpack');
    await expect(productPrice).toHaveText('$29.99');

    // Go to checkout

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

    //npx playwright test tests/Order-Process-Check.spec.js --project=chromium --headed

})
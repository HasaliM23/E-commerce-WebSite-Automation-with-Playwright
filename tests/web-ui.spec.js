const { test, expect } = require('@playwright/test');

test("Should login successfully in Swag labs",async ({page})=>{

    await page.goto("https://www.saucedemo.com/");

    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await page.locator("#login-button").click();

    await page.waitForTimeout(6000);

    const title = await page.locator('.title');
    await expect(title).toHaveText('Products');
    await expect(page).toHaveURL(/.*inventory/);


})
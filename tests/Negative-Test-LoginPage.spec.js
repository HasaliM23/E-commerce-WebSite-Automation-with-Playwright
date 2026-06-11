const {test, expect} = require('@playwright/test');

test("Should display error message for invalid login credentials" , async ({page}) =>{

    await page.goto("https://www.saucedemo.com/");

    await page.locator("#user-name").fill("invalid_user");
    await page.locator("#password").fill("invalid_password");
    await page.locator("#login-button").click();

    //error message locator

    const errorMessage = await page.locator('[data-test="error"]');

    //Assertion

    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');

    //npx playwright test tests/Negative-Test-LoginPage.spec.js --project=chromium --headed
})
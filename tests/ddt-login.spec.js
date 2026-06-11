const { test, expect } = require('@playwright/test');

// 1.(Array of Objects)
const testUsers = [
    { username: 'standard_user', expectedUrl: /.*inventory/ },
    { username: 'problem_user', expectedUrl: /.*inventory/ },
    { username: 'performance_glitch_user', expectedUrl: /.*inventory/ }
];

// 2. JavaScript forEach  method to loop through the array of test users and create a test for each user.
testUsers.forEach(user => {

    test(`Should login successfully using data-driven approach: ${user.username}`, async ({ page }) => {
        
        await page.goto("https://www.saucedemo.com/");

        // දත්ත ඇතුළත් කිරීම (ලූප් එකෙන් එන username එක ගන්නවා)
        await page.locator("#user-name").fill(user.username);
        await page.locator("#password").fill("secret_sauce"); // everyone has the same password in this case
        await page.locator("#login-button").click();

        // Verification: verify that the URL is correct and the title is displayed
        await expect(page).toHaveURL(user.expectedUrl);
        
        const title = await page.locator('.title');
        await expect(title).toHaveText('Products');
    });

});

// npx playwright test tests/ddt-login.spec.js --project=chromium --headed
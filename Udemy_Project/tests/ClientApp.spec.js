import { test, expect } from '@playwright/test';

//const { test, expect } = require('@playwright/test');

test('client App login', async ({ page }) => {


    await page.goto("https://rahulshettyacademy.com/client/login");

    await page.locator("#userEmail").fill("atest@1gmail.com");
    await page.locator("#userPassword").fill("Atest@123");
    await page.locator("#login").click();
  //  await page.waitForURL("https://rahulshettyacademy.com/client/dashboard");
    const title = await page.title();
    expect(title).toBe("Let's Shop");
})   

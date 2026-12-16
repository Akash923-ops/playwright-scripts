// using xpath
/*import { test, expect, Locator } from "@playwright/test";

test("locate dynamic element", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    // For loop
    for (let i = 1; i <= 5; i++) {

        const button: Locator = page.locator("//button[@name='stop' or @name='start']");

        await button.click();

        await page.waitForTimeout(2000);
    }
});
  */


// using Css Selector
/*import { test, expect, Locator } from "@playwright/test";

test("locate dynamic element", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    // For loop
    for (let i = 1; i <= 5; i++) {

        const button: Locator = page.locator("button[name='stop'],[name='start']");

        await button.click();

        await page.waitForTimeout(2000);
    }
});
             */


// getByRole
import { test, expect, Locator } from "@playwright/test";

test("locate dynamic element", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    // For loop
    for (let i = 1; i <= 5; i++) {

        const button: Locator = page.getByRole("button", {name: /START|STOP/});

        await button.click();

        await page.waitForTimeout(2000);
    }
});


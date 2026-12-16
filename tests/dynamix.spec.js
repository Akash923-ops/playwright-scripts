"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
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
const test_1 = require("@playwright/test");
(0, test_1.test)("locate dynamic element", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    // For loop
    for (let i = 1; i <= 5; i++) {
        const button = page.getByRole("button", { name: /START|STOP/ });
        await button.click();
        await page.waitForTimeout(2000);
    }
});
//# sourceMappingURL=dynamix.spec.js.map
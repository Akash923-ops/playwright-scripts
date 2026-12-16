"use strict";
//import { expect } from "@playwright/test";
Object.defineProperty(exports, "__esModule", { value: true });
/*import { test, expect, Locator } from "@playwright/test";

test("verify the title", async ({ page }) => {
    await page.goto("https://demo.nopcommerce.com/");

    const logo: Locator = page.getByAltText("nopCommerce demo store");

    await expect(logo).toBeVisible();
   //const logo1: Locator = page.getByText("Welcome to our store");
    //await expect(logo1).toBeVisible();
    await expect(page.getByText("Welcome to our store")).toBeVisible(); // accept full string
    await expect(page.getByText("Welcome")).toBeVisible(); // partial string
    await expect(page.getByText(/Welcome\s+To\s+Our\s+Store/i)).toBeVisible() // regular expression

    page.getByRole("link", {name:"Register"}).click()
    await expect(page.getByRole("heading", {name: "Register"})).toBeVisible();

    await page.getByLabel('First name:').fill("asjkfh");
    await page.getByLabel('Last name:').fill("sultan");
    await page.getByLabel('Email:').fill("ajss@123");
    

});
 */
const test_1 = require("@playwright/test");
(0, test_1.test)("verify the title", async ({ page }) => {
    await page.goto("https://www.flipkart.com/");
    await page.getByAltText("login").click();
    await (0, test_1.expect)(page.getByAltText(/login/)).toBeVisible();
    page.getByText("Login");
    await (0, test_1.expect)(page.getByText("Login")).toBeVisible();
    await page.getByLabel("phone").fill("132142352637");
    await (0, test_1.expect)(page.getByLabel("phone")).toHaveValue("132142352637");
    await page.getByRole("button", { name: "continue" }).click();
    await (0, test_1.expect)(page.getByRole("button", { name: "continue" })).toBeVisible();
});
//# sourceMappingURL=pwlocators.spec.js.map
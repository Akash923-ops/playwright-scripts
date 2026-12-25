


import { test, expect } from "@playwright/test";

// only for one search item
/*
test("search for laptop", async ({ page }) => {

    await page.goto("https://demowebshop.tricentis.com/");

    await page.locator("#small-searchterms").fill("14.1-inch Laptop");

    await page.locator("input[value='Search']").click();

    await expect(page.locator("h2 a").nth(0)).toContainText("14.1-inch Laptop");

});
*/

// multiple search item (for-of loop)

const searchitem :string[]=["laptop", "computer", "phone", "book"];
/*
test.describe("group", async())
{
for(const item of searchitem){
test(`search for items ${item}`, async ({ page }) => {

    await page.goto("https://demowebshop.tricentis.com/");

    await page.locator("#small-searchterms").fill("item");

    await page.locator("input[value='Search']").click();

    await expect(page.locator("h2 a").nth(0)).toContainText("item", { ignoreCase: true });
}}
)}
*/

// foreach loop



searchitem.forEach((item) => {

    test(`search for items ${item}`, async ({ page }) => {

        await page.goto("https://demowebshop.tricentis.com/");

        await page.locator("#small-searchterms").fill(item);

        await page.locator("input[value='Search']").click();

        await expect.soft(page.locator("h2 a").nth(0))
            .toContainText(item, { ignoreCase: true });

    });

});



// for each function with descibe method
test.describe("search items", () => {

    searchitem.forEach((item) => {

        test.only(`search for items ${item}`, async ({ page }) => {

            await page.goto("https://demowebshop.tricentis.com/");

            await page.locator("#small-searchterms").fill(item);

            await page.locator("input[value='Search']").click();

            await expect.soft(page.locator("h2 a").nth(0))
                .toContainText(item, { ignoreCase: true });

        });

    });

});








// multple search products
import { chromium } from "@playwright/test";

const logindata: string[][] = [
    ["laura.taylor1234@example.com", "test123", "valid"],
    ["invaliduser@example.com", "test321", "invalid"],
    ["validuser@example.com", "testxyz", "invalid"],
    ["", "", "invalid"]];

test.describe("suit for pracrice", () => {

    test.only(`search for uname, pwd ${"email"},${"pwd"},${"validity"}`, async () => {
        test.setTimeout(120000);
        const browser = await chromium.launch();
        const context = await browser.newContext();
        const page = await context.newPage();

        page.setDefaultTimeout(10000);
        page.setDefaultNavigationTimeout(30000);

        await page.goto("https://demowebshop.tricentis.com");

        // or

        for (let [email, pwd, validity] of logindata) {

            console.log(email, pwd, validity);

            await page.locator(".ico-login").click();
            await page.locator("#Email").fill(email);
            await page.locator("#Password").fill(pwd);
            await page.locator("input[class='button-1 login-button']").click();

            if (validity === "valid") {
                const logout = page.locator("a[class='ico-logout']");
                await expect(logout).toBeVisible();
                await logout.click();
            } else {
                const error = page.locator(".validation-summary-errors");
                await expect(error).toBeVisible();
            }
        }

        await browser.close();
    });
});
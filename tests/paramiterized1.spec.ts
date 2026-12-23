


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





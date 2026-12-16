

import { test, expect, Locator } from "@playwright/test";

test("dropdown", async ({ page }) => {

    await page.goto("https://www.flipkart.com/");
    //await page.waitForTimeout(3000);

    const search: Locator = page.locator("input[name='q']");
    await search.fill("smart");

    // Get all the suggested options
    const a: Locator = page.locator("ul li");

    const option = await a.count();
    console.log(option);

    // Print all the suggested options in the console

    console.log(await a.nth(5).innerText()); // single


    //multiple
    for (let i = 0; i < option; i++) {
        // console.log(await a.nth(i).innerText());
        // or
        console.log(await a.nth(i).textContent());
    }

    const d = await a.nth(5).innerText();

    // select/click on the smartphone
    for (let i = 0; i < option; i++) {

        const text = await a.nth(i).innerText();

        if (text === "smartphone") {
            await a.nth(i).click();
            break;
        }
    }

    await page.waitForTimeout(3000);

});

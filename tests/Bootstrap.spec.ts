
import { test, expect, Locator } from "@playwright/test";

test("bootstrap", async ({ page }) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    await page.locator('input[name="username"]').fill("Admin");

    await page.locator('input[name="password"]').fill("admin123");

    await page.locator('button[type="submit"]').click();

    // Click on the PIM
    await page.getByText("PIM").click();

    // Choose the listbox
    await page.locator("form i").nth(2).click();

    await page.waitForTimeout(3000);

    // Capture all the options
    const a: Locator = page.locator('div[role="listbox"] span');

    await page.waitForTimeout(3000);

    // Count
    const count1: number = await a.count();

    console.log(count1);

    // Print all the options
    console.log(await a.allTextContents());

    for (let i = 0; i < count1; i++) {

        console.log(await a.nth(i).innerText());

    }

    // Select/click on option
    for (let i = 0; i < count1; i++) {

        const text = await a.nth(i).innerText();

        if (text === "Account Assistant") {

            console.log(text);

            await a.nth(i).click();

            break;
        }
    }

});


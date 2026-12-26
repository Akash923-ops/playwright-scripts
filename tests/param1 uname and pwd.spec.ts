









import { test, expect } from "@playwright/test";

const validdata: string[][] = [
    ["laura.taylor1234@example.com", "test123", "valid"],
    ["invaliduser@example.com", "test321", "invalid"],
    ["validuser@example.com", "testxyz", "invalid"],
    ["", "", "invalid"]
];

test.describe("email and pwd", () => {

    for (const [email, Password, validity] of validdata) {

        test(`search email and pwd - ${email}, ${Password}`, async ({ page }) => {

            await page.goto("https://demowebshop.tricentis.com/login");

            await page.locator("#Email").fill(email);

            await page.locator("#Password").fill(Password);

            await page.locator("input[value='Log in']").click();

            // Login validation

            if (validity.toLowerCase() === "valid") {

                const logout = page.locator("a.ico-logout");

                await expect(logout).toBeVisible({ timeout: 5000 });

            } else {

                await expect(page.locator(".validation-summary-errors"))
                    .toBeVisible({timeout:5000});


                    expect(page).toHaveURL("https://demowebshop.tricentis.com/login")

            }

        });

    }

});


import {  chromium } from "@playwright/test";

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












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


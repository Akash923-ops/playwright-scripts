
import { test, expect } from "@playwright/test";
import fs from "fs";

//reading data from JSON
const data = "./testdata/Data.json";
const logindata: any = JSON.parse(fs.readFileSync(data, "utf-8"));
test.describe("email and pwd", () => {

    for (const { email, Password, validity } of logindata) {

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
                    .toBeVisible({ timeout: 5000 });

                await expect(page).toHaveURL("https://demowebshop.tricentis.com/login");

            }

        });

    }

});




//or 

// import { test, expect } from "@playwright/test";
// import fs from "fs";

// //reading data from JSON
// const data = "./testdata/Data.json";
// const logindata: any = JSON.parse(fs.readFileSync(data, "utf-8"));

// test.describe("email and pwd", () => {

//     test("search email and pwd", async ({ page }) => {
//         test.setTimeout(120000);

//         for (const { email, Password, validity } of logindata) {
//             console.log(email, Password, validity);

//             await page.goto("https://demowebshop.tricentis.com/login");
//             await page.locator("#Email").fill(email);
//             await page.locator("#Password").fill(Password);
//             await page.locator("input[value='Log in']").click();

//             // Login validation
//             if (validity.toLowerCase() === "valid") {
//                 const logout = page.locator("a.ico-logout");
//                 await expect(logout).toBeVisible({ timeout: 5000 });
//                 await logout.click();
//             } else {
//                 await expect(page.locator(".validation-summary-errors"))
//                     .toBeVisible({ timeout: 5000 });
//                 await expect(page).toHaveURL("https://demowebshop.tricentis.com/login");
//             }
//         }
//     });
// });
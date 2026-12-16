import { test, expect } from "@playwright/test";
import * as fs from "fs";
import { parse } from "csv-parse/sync";   // install the csv-pparse module to read csv file (npm install csv-parse)

const csvpath = "./testdata/data-csv.csv";

const csvdata: string = fs.readFileSync(csvpath, "utf-8");

const records: any[] = parse(csvdata, {
    columns: true,
    skip_empty_lines: true
});

test.describe("email and pwd", () => {

    for (const data of records) {

        test(`search email and pwd - ${data.email}, ${data.Password}`, async ({ page }) => {

            await page.goto("https://demowebshop.tricentis.com/login");

            await page.locator("#Email").fill(data.email);

            await page.locator("#Password").fill(data.Password);

            await page.locator("input[value='Log in']").click();

            // Login validation

            if (data.validity.toLowerCase() === "valid") {

                const logout = page.locator("a.ico-logout");

                await expect(logout).toBeVisible({ timeout: 5000 });

            } else {

                await expect(page.locator(".validation-summary-errors"))
                    .toBeVisible({ timeout: 5000 });

                await expect(page).toHaveURL(
                    "https://demowebshop.tricentis.com/login"
                );

            }

        });

    }

});
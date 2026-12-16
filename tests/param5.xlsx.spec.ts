import { test, expect } from "@playwright/test";

import fs from 'fs';
import * as XLSX from "xlsx";

// load excel file
// file -- workbook, sheet, column and row
//npm install xlsx --save-dev --install

const xlspath = "./testdata/Data.xlsx";      // take the data
 
const workbook = XLSX.readFile(xlspath);       // read the file

const sheetname = workbook.SheetNames[0];      // take the sheetsNO

const wotksheet = workbook.Sheets[sheetname]; // take the sheets

const logindata: any[] = XLSX.utils.sheet_to_json(wotksheet);  // convert to jason file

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

                await expect(page).toHaveURL(
                    "https://demowebshop.tricentis.com/login"
                );

            }

        });

    }

});

import { test, expect } from "@playwright/test";
import * as XLSX from "xlsx";
import fs from "fs"

// Load Excel file
const xlspath = "./testdata/Data.xlsx";

const workbook = XLSX.readFile(xlspath);

const sheetname = workbook.SheetNames[0];

const worksheet = workbook.Sheets[sheetname];

// Convert Excel data into JSON
const logindata: any[] = XLSX.utils.sheet_to_json(worksheet);

test.describe("email and pwd", () => {

    for (const { Email, password, validity } of logindata) {

        test(`email and pwd for user - ${Email}, ${password}`, async ({ page }) => {

            await page.goto("https://demowebshop.tricentis.com/login");

            await page.locator("#Email").fill(Email);

            await page.locator("#Password").fill(password);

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

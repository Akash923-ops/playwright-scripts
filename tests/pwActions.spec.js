"use strict";
/*import { test, expect, Locator } from "@playwright/test";

// text input/ textBox
test("Actions", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const textBox: Locator = page.locator("#name");

    // Check textbox visibility and enabled status
    await expect(textBox).toBeVisible();
    await expect(textBox).toBeEnabled();

    // Get maxlength attribute
    const a = await textBox.getAttribute("maxlength");
    expect(a).toBe("15");

    // Fill textbox
    await textBox.fill("hiiii");

    // Get textbox value
    const maxlength = await textBox.inputValue();

    console.log("TextBox value: " + maxlength);

    // Verify textbox value
    expect(maxlength).toBe("hiiii");
                                 */
Object.defineProperty(exports, "__esModule", { value: true });
// radio button
/*import { test, expect, Locator } from "@playwright/test";

test("radio button", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const Radiobutton: Locator = page.locator("#male");

    // Check visibility and enabled status
    await expect(Radiobutton).toBeVisible();
    await expect(Radiobutton).toBeEnabled();

    // Verify radio button is initially unchecked
    expect(await Radiobutton.isChecked()).toBe(false);

    // Select radio button
    await Radiobutton.check();

    // Verify radio button is checked
    expect(await Radiobutton.isChecked()).toBe(true);

    // Assertion using Playwright expect
    await expect(Radiobutton).toBeChecked();
                                  */
// 1. ChekBox
/*import { test, expect, Locator } from "@playwright/test";

test.only("check box", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const checkbox: Locator = page.getByLabel("Sunday");

    // Check checkbox
    await checkbox.check();

    // Verify checkbox is checked
    await expect(checkbox).toBeChecked();
                                            */
// 2. select all the chek box and asser in each checked
const test_1 = require("@playwright/test");
test_1.test.only("check box", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    const days = [
        "sunday",
        "monday",
        "tuesday",
        "wednesday",
        "thursday",
        "friday",
        "saturday"
    ];
    // 3.  Create locators for all checkboxes
    const chekBox1 = days.map(day => page.getByLabel(day, { exact: true }));
    // Verify checkbox count
    (0, test_1.expect)(chekBox1.length).toBe(7);
    // Check all checkboxes
    for (const check1 of chekBox1) {
        await check1.check();
        await (0, test_1.expect)(check1).toBeChecked();
        await page.waitForTimeout(3000);
    }
    // 4.  unchecked last 3 boxes and assert
    // Uncheck the last 3 checkboxes
    for (const check1 of chekBox1.slice(-3)) {
        await check1.uncheck();
        await (0, test_1.expect)(check1).not.toBeChecked();
        await page.waitForTimeout(3000);
    }
    // 5. Topple checkboxes:  if checked, unchake, if unchake, check. assert state flipped
    for (const check1 of chekBox1) {
        if (await check1.isChecked()) {
            // If already checked, uncheck it
            await check1.uncheck();
            await (0, test_1.expect)(check1).not.toBeChecked();
        }
        else {
            // If unchecked, check it
            await check1.check();
            await (0, test_1.expect)(check1).toBeChecked();
        }
    }
    // 6. randomly selected a checkboxes -select checkbox by index [1,3,6]
    const indexes = [1, 3, 6];
    for (const i of indexes) {
        await chekBox1[i].check();
        await (0, test_1.expect)(chekBox1[i]).toBeChecked();
    }
    await page.waitForTimeout(3000);
    // 7. select the checkbox based on the labels
    const weekname = "wednesday";
    for (const label of days) {
        if (label.toLowerCase() === weekname.toLowerCase()) {
            const checkbox1 = page.getByLabel(label);
            await checkbox1.check();
            await (0, test_1.expect)(checkbox1).toBeChecked();
        }
    }
});
//# sourceMappingURL=pwActions.spec.js.map
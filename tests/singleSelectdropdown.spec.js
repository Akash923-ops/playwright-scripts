"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const test_1 = require("@playwright/test");
(0, test_1.test)("single select dropdown", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    // 1. select option from the dropdown
    // Select by visible text
    //await page.locator("#country").selectOption("India");
    // Select by value attribute
    //await page.locator("#country").selectOption({ value: "uk" });
    // Select by label
    // await page.locator("#country").selectOption({ label: "UK" });
    // Select by index
    // await page.locator("#country").selectOption({ index: 3 });
    // 2. check the number of option present in the dropdown
    const alldropdown = page.locator("#country>option");
    await (0, test_1.expect)(alldropdown).toHaveCount(10);
    // 3. check an option present in dropdown
    const a = (await alldropdown.allTextContents()).map(test => test.trim());
    console.log(a);
    (0, test_1.expect)(a).toContain("japan");
    // 4. printing option in the dropdown
    for (const option of a) {
        console.log(option);
    }
    await page.waitForTimeout(3000);
});
//# sourceMappingURL=singleSelectdropdown.spec.js.map
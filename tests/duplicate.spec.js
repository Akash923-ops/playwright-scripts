"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const test_1 = require("@playwright/test");
(0, test_1.test)("multi dropdown - find duplicates", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    // Dropdown without duplicates
    const duplicate = page.locator("#animals > option");
    // Dropdown having duplicates
    // const duplicate: Locator = page.locator("#colors > option");
    // Get dropdown option text and trim
    const options = (await duplicate.allTextContents()).map(text => text.trim());
    const mySet = new Set(); // set  -- not allow duplicate value
    const dubl = []; //  array -- duplicate allow
    for (const option of options) {
        if (mySet.has(option)) {
            dubl.push(option);
        }
        else {
            mySet.add(option);
        }
    }
    // Check duplicate values
    if (dubl.length > 0) {
        console.log("Duplicate values are present");
    }
    else {
        console.log("No duplicate values are present");
    }
    console.log("Duplicate values:", dubl);
    console.log("Unique values:", mySet);
    // Verify that no duplicate values are present
    // expect(dubl.length).toBe(0);
});
//# sourceMappingURL=duplicate.spec.js.map
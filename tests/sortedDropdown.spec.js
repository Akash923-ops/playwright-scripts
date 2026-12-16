"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const test_1 = require("@playwright/test");
(0, test_1.test)("sorted order", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    // const sorted: Locator = page.locator("#animals > option");    // sorted fropdown
    const sorted = page.locator("#colors > option"); // unsorted dropdown
    const c = (await sorted.allTextContents()).map(text => text.trim());
    console.log(c);
    // Original array
    const original = [...c];
    // Sort the array alphabetically
    const sortedArray = [...c].sort();
    console.log("Original array:", original);
    console.log("Sorted array:", sortedArray);
    // Verify dropdown options are in sorted order
    (0, test_1.expect)(original).toEqual(sortedArray);
});
//# sourceMappingURL=sortedDropdown.spec.js.map
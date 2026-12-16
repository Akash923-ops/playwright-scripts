"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const test_1 = require("@playwright/test");
(0, test_1.test)("multi dropdown", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    // 1. Select options from the dropdown
    // By visible text
    await page.locator("#colors").selectOption(["Red", "Blue", "Green"]);
    // By value attribute
    await page.locator("#colors").selectOption(["red", "blue", "green"]);
    // By label
    await page.locator("#colors").selectOption([
        { label: "Red" },
        { label: "Blue" },
        { label: "Green" }
    ]);
    // By index
    await page.locator("#colors").selectOption([
        { index: 2 },
        { index: 3 }
    ]);
    // 2. Check how many options are present in the dropdown
    const multiple = page.locator("#colors > option");
    await (0, test_1.expect)(multiple).toHaveCount(7);
    // 3. Trim the option text
    const b = (await multiple.allTextContents()).map(test => test.trim());
    console.log(b);
    (0, test_1.expect)(b).toContain("Green");
    // For-of loop
    for (const option of b) {
        console.log(option);
    }
});
//# sourceMappingURL=multiSelectdropdown.spec.js.map
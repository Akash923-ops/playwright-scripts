
import { test, expect, Locator } from "@playwright/test";

test("multi dropdown", async ({ page }) => {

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

    const multiple: Locator = page.locator("#colors > option");

    await expect(multiple).toHaveCount(7);

    // 3. Trim the option text

    const b: string[] = (await multiple.allTextContents()).map(test => test.trim());

    console.log(b);
    expect(b).toContain("Green")

    // For-of loop

    for (const option of b) {
        console.log(option);
    }

});

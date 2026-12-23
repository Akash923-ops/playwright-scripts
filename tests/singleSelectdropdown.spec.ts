
import { test, expect, Locator } from "@playwright/test";

test("single select dropdown", async ({ page }) => {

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

    const alldropdown: Locator=page.locator("#country>option");
    await expect(alldropdown).toHaveCount(10)

    // 3. check an option present in dropdown

    const a: String[]=(await alldropdown.allTextContents()).map(test=>test.trim())
    console.log(a);
    expect(a).toContain("japan")

    // 4. printing option in the dropdown

    for(const option of a)
    {
        console.log(option)
    }
    await page.waitForTimeout(3000);

});






//MULTI SELECT DROPDOWN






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

import { test, expect, Locator } from "@playwright/test";

test("sorted order", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

   // const sorted: Locator = page.locator("#animals > option");    // sorted fropdown
    const sorted: Locator = page.locator("#colors > option");           // unsorted dropdown
    expect(sorted).toHaveCount(7);

    const c: string[] = (await sorted.allTextContents()).map(text => text.trim());

    console.log(c);
    expect(c).toContain("Green")

    // Original array
    const original: string[] = [...c];

    // Sort the array alphabetically
    const sortedArray: string[] = [...c].sort();

    console.log("Original array:", original);
    console.log("Sorted array:", sortedArray);

    // Verify dropdown options are in sorted order
    expect(original).toEqual(sortedArray);

});



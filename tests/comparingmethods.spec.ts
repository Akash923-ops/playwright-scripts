
import { test, expect, Locator } from "@playwright/test";

test("comparing methods", async ({ page }) => {

    await page.goto("https://demowebshop.tricentis.com/");

    const products: Locator = page.locator(".product-title");

    // 1. innerText()
    // 2. textContent()

    console.log("Inner Text: " + await products.nth(1).innerText());

    console.log("Text Content: " + await products.nth(3).textContent());

    const count: number = await products.count();

for (let i = 0; i < count; i++) {

    // 1. innerText()
    const innerText: string = await products.nth(i).innerText();
    console.log("Inner Text: " + innerText);

    // 2. textContent()
const textContent: string | null = await products.nth(i).textContent();
console.log("Text Content: " + textContent);

// 3. textContent() with trim()
const trimmedText: string | null = await products.nth(i).textContent();
console.log("Trimmed Text: " + trimmedText?.trim());

    }
// 1. allInnerTexts()
const productname: string[] = await products.allInnerTexts();
console.log("Product Names: ", productname);

// 2. allTextContents()
const alltext: string[] = await products.allTextContents();
console.log("All Text Content: ", alltext);

// 3. Trim()
const array: string[] = alltext.map(text => text.trim());
console.log("Trimmed Text: ", array);

// all()
//
const z: Locator[] = await products.all();

console.log(z);

// Get text of second product
console.log(await z[1].innerText());

// Using for...of loop
for (const a of z) {

    const b: string = await a.innerText();
    console.log(b);
}

// Using for...in loop
for (const i in z) {

    console.log(await z[i].innerText());
}

});


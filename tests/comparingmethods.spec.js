"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const test_1 = require("@playwright/test");
(0, test_1.test)("comparing methods", async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/");
    const products = page.locator(".product-title");
    // 1. innerText()
    // 2. textContent()
    console.log("Inner Text: " + await products.nth(1).innerText());
    console.log("Text Content: " + await products.nth(3).textContent());
    const count = await products.count();
    for (let i = 0; i < count; i++) {
        // 1. innerText()
        const innerText = await products.nth(i).innerText();
        console.log("Inner Text: " + innerText);
        // 2. textContent()
        const textContent = await products.nth(i).textContent();
        console.log("Text Content: " + textContent);
        // 3. textContent() with trim()
        const trimmedText = await products.nth(i).textContent();
        console.log("Trimmed Text: " + trimmedText?.trim());
    }
    // 1. allInnerTexts()
    const productname = await products.allInnerTexts();
    console.log("Product Names: ", productname);
    // 2. allTextContents()
    const alltext = await products.allTextContents();
    console.log("All Text Content: ", alltext);
    // 3. Trim()
    const array = alltext.map(text => text.trim());
    console.log("Trimmed Text: ", array);
    // all()
    //
    const z = await products.all();
    console.log(z);
    // Get text of second product
    console.log(await z[1].innerText());
    // Using for...of loop
    for (const a of z) {
        const b = await a.innerText();
        console.log(b);
    }
    // Using for...in loop
    for (const i in z) {
        console.log(await z[i].innerText());
    }
});
//# sourceMappingURL=comparingmethods.spec.js.map
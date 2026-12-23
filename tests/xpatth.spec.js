/*"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const test_1 = require("@playwright/test");
(0, test_1.test)("verify the xpath", async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/login");
    // 1. Relative XPath
    page.locator("//input[@value='Search store']");
    (0, test_1.expect)(page.locator("//input[@value='Search store']"));
    // 2. Absolute XPath
    //const absolute: Locator = page.locator("xpath=/html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/a[1]/img[1]");
    //await expect(absolute).toBeVisible();
    //3. CONTAINS
    const procudts = Page.locator("//h2/a[contains(@href, ", internet, ")]");
    const counts = p, await, rocudts, count;
    (); // count
    console.log("no of interner:" + counts); //
    (0, test_1.expect)(counts).toBeGreaterThan(0); // 
    //console.log(await procudts.textContent()); // it work when there is signle elements
    // multiple products
    console.log("first procucts:" + await procudts.first().textContent());
    console.log("last procucts:" + await procudts.last().textContent());
    console.log("nth procucts:" + await procudts.nth(2).textContent());
    const productsTitle = await page.allTextContents(); // return the group of elements
    console.log("all forma in arrays:" + productsTitle);
    for (let pt of productsTitle) {
        console.log(pt);
    }
    // 4. start-with -- return multiple valuw with start name
    const build = page.locator("//h2/a[starts-with(@href, '/25-virtual-gift-card')]");
    const number, build, count;
    ();
    console.log("no of products:" + number);
    await (0, test_1.expect)(number).toBeGreaterThan(0);
    //5.  text()
    const a = page.locator("//a[text()=", Register, "]");
    await (0, test_1.expect)(a).toBeVisible();
    // 6. last()
    //div[@class="column follow-us"]//li[last()]
    //div[@class="column follow-us"]//li [position()=1]
    //div[@class="column follow-us"]//li[1] or [2]
    const last = page.locator("div[@class=", column, follow - us, "]//li[last()]");
    await (0, test_1.expect)(last).toBeVisible();
    console.log("last content:" + await last.textContent());
    //7.  position
    const position = page.locator("div[@class=", column, follow - us, "]//li[position()=1]");
    await (0, test_1.expect)(last).toBeVisible();
    console.log("last content:" + await postion.textContent());
});
    * /;
/*
//1. Relative Xpath
import { test, expect, Locator } from "@playwright/test";

test("xpath", async ({ page }) => {

    const relative: Locator = page.locator("//input[@class='search-box-text ui-autocomplete-input']");

    await expect(relative).toBeVisible();



});
        */
// 2.  contains
/*
import { test, expect, Locator } from "@playwright/test";

test("xpath", async ({ page }) => {

    const products: Locator = page.locator("//h2/a[contains(@href, 'computer')]");

    const number = await products.count();

    expect(number).toBeGreaterThan(0);

    const Title: string[] = await products.allTextContents();

    console.log("all text:" + Title);

    for (let pt of Title) {
        console.log(pt);
    }

});
 */

/*
// 3.  Starts-with
(0, test_1.test)("xpath", async ({ page }) => {
    const products = page.locator("//h2/a[starts-with(@href, '/build')]");
    const number = await products.count();
    (0, test_1.expect)(number).toBeGreaterThan(0);
});
// 5. text()
(0, test_1.test)("xpath", async ({ page }) => {
    const products = page.locator("//a[text()='Register']");
    await (0, test_1.expect)(products).toBeVisible();
});
// 6. last()
//div[@class="column follow-us"]//li[last()]
//div[@class="column follow-us"]//li [position()=1]
//div[@class="column follow-us"]//li[1] or [2]
const last = page.locator("//div[@class='column follow-us']//li[last()]");
await (0, test_1.expect)(last).toBeVisible();
console.log("last content:" + await last.textContent());
//7.  position
const position = page.locator("//div[@class='column follow-us']//li[position()=1]");
await (0, test_1.expect)(position).toBeVisible();
console.log("last content:" + await position.textContent());
;
//# sourceMappingURL=xpatth.spec.js.map


*/
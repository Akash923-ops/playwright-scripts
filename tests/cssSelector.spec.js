"use strict";
/* css (cascading style sheet)

types of css selector

1. absolute css locator
2. relative css locator

1. tag with id                       tag name#id value                        or      #id
2. tag with class                    tag.class                     or      .class
3.tag with any other attributr        tag[attribute =value]        or      [attribute =value]
4. tag with class and attribute      tag.class[attribute = value]  or       class[attribute = value]
              */
Object.defineProperty(exports, "__esModule", { value: true });
const test_1 = require("@playwright/test");
(0, test_1.test)("cssSelector", async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/login");
    //2.   with id
    //const css: Locator = page.locator("#small-searchterms");
    //await expect(css).toBeVisible();
    //await css.fill("t shirt");
    // 2. with class
    //await page.locator("input.search-box-text ").fill("hiii")
    // with attribute
    //await page.locator("[name='q'] ").fill("hiii")
    // with class and attribute
    await page.locator(".search-box-text[name='q'] ").fill("hiii");
    await page.waitForTimeout(5000);
});
//# sourceMappingURL=cssSelector.spec.js.map
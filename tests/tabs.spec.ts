
// Browser --->  context ---> pages
// Browsers are chromium, firefox, webkit
// contexts --> we can have multiple contexts for multiple users/apps for the same browser
                 // provide a way to multiple independent browsers
// page ---> New Tab, Window, Popup                 


import { test, expect, chromium, firefox } from "@playwright/test";

test("tabs", async () => {

    const browser = await chromium.launch();

    const context = await browser.newContext();

    const parentPage = await context.newPage();

    await parentPage.goto("https://testautomationpractice.blogspot.com/");
    // two statement should go parallaly
    //context.waitForEvent("page");
    //parentPage.locator("button[onclick='myFunction()']").click();

    // First approach: Using context.waitForEvent("page")

    const [childPage] = await Promise.all([
        context.waitForEvent("page"),
        parentPage.locator("button[onclick='myFunction()']").click()
    ]);

   

    const pages = context.pages();  // // Get all pages (returns array)

    console.log("No of pages:", pages.length);

    console.log("No of parent page:", await pages[0].title());

    console.log("No of child page:", await pages[1].title());

    // Second approach: Using 1 parentPage and 1 childPage directly

    console.log("No of parent page:", await parentPage.title());

    console.log("No of child page:", await childPage.title());
   await parentPage.waitForTimeout(3000)

   // await browser.close();

});

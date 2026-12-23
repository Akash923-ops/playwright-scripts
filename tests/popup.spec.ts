

// import { test, expect } from "@playwright/test";

// test("popup", async ({ browser }) => {

//     const context = await browser.newContext();
//     const page = await context.newPage();

//    await page.goto("https://testautomationpractice.blogspot.com/");

//     // Work parallelly - wait for popup and click

//     const [child] = await Promise.all([
//         page.waitForEvent("popup"),
//         page.locator("#PopUp").click()
//     ]);

//     // Get all pages

//     const page1 = context.pages();

//     console.log("No of pages:", page1.length);

//     console.log("Parent URL:", page1[0].url());   // retun url of main page
//     console.log("Child URL:", page1[1].url()); // selenium

//     // Loop through all pages
//     // specific action

//     for (let sl of page1) {

//         const title = await sl.title();

//         console.log("Title:", title);

//         if (title.includes("Selenium")) {

//             await sl.locator(".selenium-button.selenium-green-on-white.text-uppercase.fw-bold").click();
// await page.waitForTimeout(3000);
//         }

//         await sl.close();
//     }

    

// });

  

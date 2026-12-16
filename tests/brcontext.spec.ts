
import{test, expect,chromium,firefox,webkit} from "@playwright/test"


test("br context", async () => {

    const browser = await chromium.launch(); // creat a browser

    const context = await browser.newContext(); // create a context

     // create a 2 pages
    const page1 = await context.newPage(); 
    const page2 = await context.newPage();  
    console.log("no of pages:", context.pages().length)

              await page1.goto("https://playwright.dev/")
              await expect(page1).toHaveTitle("Fast and reliable end-to-end testing for modern web apps | Playwright")

              await page2.goto("https://www.selenium.dev/")
              await expect(page2).toHaveTitle("Selenium")



    //await page.goto("https://testautomationpractice.blogspot.com/");

    await page1.waitForTimeout(3000);
    await page2.waitForTimeout(3000);

    //await browser.close();

});



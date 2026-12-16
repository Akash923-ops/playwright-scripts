
import { test, expect } from "@playwright/test";

test("popup", async ({ browser }) => {

    const context = await browser.newContext();
    //const context = await browser.newContext({httpCredrentials:{uasername:'Admin', password: 'admin123'}});
    const page = await context.newPage();
   

https://opensource-demo.orangehrmlive.com/web/index.php/auth/login

page .locator("https://username:password@opensource-demo.orangehrmlive.com/web/index.php/auth/login")

await page.waitForTimeout(3000)
}

);

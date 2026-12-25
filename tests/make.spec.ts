import { test } from "@playwright/test";

test.only("test1", async ({ page }) => {
    
   await page.goto("https://testautomationpractice.blogspot.com/");

   const date=page.locator("#datepicker");

        const year:number=2027;
        const month:string="12";
        const date1:number=25;

      await  date.fill(`${year}/${month}/${date1}`)
await      page.locator(".ui-datepicker-next ").click();
await page.waitForTimeout(30000)

})
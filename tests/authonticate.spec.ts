
import { test, expect,Locator } from "@playwright/test";

// test("popup", async ({ browser }) => {

//     const context = await browser.newContext();
//     //const context = await browser.newContext({httpCredrentials:{uasername:'Admin', password: 'admin123'}});
//     const page = await context.newPage();
   

// https://opensource-demo.orangehrmlive.com/web/index.php/auth/login

// page .locator("https://username:password@opensource-demo.orangehrmlive.com/web/index.php/auth/login")

// await page.waitForTimeout(3000)
// }

// );




test.describe('suit', () => {

    test('test', async ({ page }) => {

        await page.goto("https://www.letskodeit.com/practice");

        const radio: string[] = ["bmw", "benz", "honda"];

        // Check radio buttons are initially unchecked
        for (let r of radio) {

            const radiobutton: Locator = page.locator(`input[name="cars"][value="${r}"]`);

            await expect(radiobutton).not.toBeChecked();

            await radiobutton.check();

            await expect(radiobutton).toBeChecked();

            await page.waitForTimeout(3000);
        }

        // Using map() to get all radio button locators
        const f = radio.map(r => page.locator(`input[name="cars"][value="${r}"]`));

        console.log(f.length);

        expect(f).toHaveLength(3);

        // Check all radio buttons one by one
        for (let d of f) {

            await d.check();

            await expect(d).toBeChecked();

            await page.waitForTimeout(3000);
        }

    });

});



import { test, expect, Locator,chromium } from "@playwright/test";

// 1.text input/ textBox
test("Actions", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const textBox: Locator = page.locator("#name");

    // Check textbox visibility and enabled status
    await expect(textBox).toBeVisible();
    await expect(textBox).toBeEnabled();

    // Get maxlength attribute
    const a = await textBox.getAttribute("maxlength");
    expect(a).toBe("15");

    // Fill textbox
    await textBox.fill("hiiii");

    // Get textbox value
    const maxlength = await textBox.inputValue();

    console.log("TextBox value: " + maxlength);

    // Verify textbox value
    expect(maxlength).toBe("hiiii");

       /*

import { test, expect, Locator, chromium } from "@playwright/test";

test.describe("suit", async () => {

    test.only('test', async () => {

        const browser = await chromium.launch({ headless: false });

        const context = await browser.newContext();

        const page = await context.newPage();

        await page.goto("https://testautomationpractice.blogspot.com/");

        // Get textboxes
        const d: Locator[] = [
            page.getByPlaceholder("Enter Name"),
            page.getByPlaceholder("Enter Email"),
            page.getByPlaceholder("Enter Phone"),
            page.locator("textarea").first()   // Address (textarea)


            or

             page.locator('input[name="name"]'),
    page.locator('input[name="email"]'),
    page.locator('input[name="phone"]'),
    page.locator('textarea[name="address"]'),
        ];

        // Check visibility and enabled
        for (let s of d) {
            await expect(s).toBeVisible();
            await expect(s).toBeEnabled();
        }

        // Fill values
        await d[0].fill("akash");
        await d[1].fill("akash@123353");
        await d[2].fill("1124423534");
        await d[3].fill("vijaya");

        // Name
        const v: string | null = await d[0].getAttribute("maxlength");
        console.log("Name maxlength:", v);
        expect(v).toBe("15");

        const q: string = await d[0].inputValue();
        console.log("Name value:", q);
        expect(q).toBe("akash");

        // Email
        const e: string | null = await d[1].getAttribute("maxlength");
        console.log("Email maxlength:", e);
        expect(e).toBe("25");

        const r: string = await d[1].inputValue();
        console.log("Email value:", r);
        expect(r).toBe("akash@123353");

        // Phone
        const t: string | null = await d[2].getAttribute("maxlength");
        console.log("Phone maxlength:", t);
        expect(t).toBe("10");

        const y: string = await d[2].inputValue();
        console.log("Phone value:", y);
        expect(y).toBe("1124423534");

        // Address
        const u: string | null = await d[3].getAttribute("maxlength");
        console.log("Address maxlength:", u);
        expect(u).toBeNull();

        const i: string = await d[3].inputValue();
        console.log("Address value:", i);
        expect(i).toBe("vijaya");

        await browser.close();

    });

});
       */



                                 
})

 /*
import { test, expect, Locator, chromium } from "@playwright/test";

test.describe("suit", async () => {

    test.only('test', async () => {

        const browser = await chromium.launch({ headless: false });

        const context = await browser.newContext();

        const page = await context.newPage();

        await page.goto("https://testautomationpractice.blogspot.com/");

        // Get textboxes
        const d: Locator[] = [
            page.getByPlaceholder("Enter Name"),
            page.getByPlaceholder("Enter EMail"),
            page.getByPlaceholder("Enter Phone"),
            page.getByRole("textbox").nth(3),   // Address textarea (4th textbox on the page)
        ];

        // Check visibility and enabled
        for (let g of d) {

            await expect(g).toBeVisible();

            await expect(g).toBeEnabled();

        }

        // Fill textbox values
        await d[0].fill("akash");

        await d[1].fill("aksh@jdafj");

        await d[2].fill("1242536346");

        await d[3].fill("vijaya");

        // Get maxlength attribute (may be null if the page doesn't set one)
        const f = await d[0].getAttribute("maxlength");

        console.log("Maximum length:", f);
        expect(f).toBe(15);

        // Get textbox values
        const v = await d[0].inputValue();

        console.log("Textbox value:", v);

        expect(v).toBe("akash");

        expect(await d[1].inputValue()).toBe("aksh@jdafj");

        expect(await d[2].inputValue()).toBe("1242536346");

        expect(await d[3].inputValue()).toBe("vijaya");

        await browser.close();

    });

});

 */






    // 2. radio button


/*import { test, expect, Locator } from "@playwright/test";

test("radio button", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const Radiobutton: Locator = page.locator("#male");

    // Check visibility and enabled status
    await expect(Radiobutton).toBeVisible();
    await expect(Radiobutton).toBeEnabled();

    // Verify radio button is initially unchecked
    expect(await Radiobutton.isChecked()).toBe(false);

    // Select radio button
    await Radiobutton.check();

    // Verify radio button is checked
    expect(await Radiobutton.isChecked()).toBe(true);

    // Assertion using Playwright expect
    await expect(Radiobutton).toBeChecked();


     and 

     
     import { test, expect, Locator, chromium } from "@playwright/test";
     
     test.describe("suit", async () => {
     
         test.only('test', async () => {
     
             const browser = await chromium.launch({ headless: false });
     
             const context = await browser.newContext();
     
             const page = await context.newPage();
     
             await page.goto("https://testautomationpractice.blogspot.com/");
     
             // Get radio buttons
     
             const days: string[] = ["#male", "#female"];
     
             const d: Locator[] = days.map(index =>
                 page.locator(index)


                 or
                  const days: string[] = ["male", "female"];

       

const d: Locator[] = days.map(index =>
    page.locator(`[id="${index}"]`)
             );

             or

             const days: string[] = ["Male", "Female"];

        const f: Locator[] = days.map(index =>
            page.getByLabel(index, { exact: true })

            //or
        // const radios: Locator[] = genders.map(name => page.getByRole('radio', { name, exact: true })



     
             // Check radio buttons
             for (let f of d) {
     
                 await expect(f).toBeVisible();
     
                 await expect(f).toBeEnabled();
     
                 await f.check();
     
                 await expect(f).toBeChecked();
     
                 console.log("Radio button selected");
     
             }
     
             await page.waitForTimeout(5000);
     
             await browser.close();
     
         });
     
     });
     



                                  */
// 3 check box
//======
// 1. ChekBox
/*import { test, expect, Locator } from "@playwright/test";

test.only("check box", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const checkbox: Locator = page.getByLabel("Sunday");

    // Check checkbox
    await checkbox.check();

    // Verify checkbox is checked
    await expect(checkbox).toBeChecked();
                                            */

 // 2. select all the chek box and asser in each checked


test.describe("suit", async () => {

    test.only('test', async () => {

        const browser = await chromium.launch({ headless: false });

        const context = await browser.newContext();

        const page = await context.newPage();

        await page.goto("https://testautomationpractice.blogspot.com/");

        // Checkboxes
        const d: string[] = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

        const f: Locator[] = d.map(label =>
            page.getByLabel(label, { exact: true })


            //or

            //const radios: Locator[] = genders.map(name => page.getByRole('checkbox', { name, exact: true })
            
        );

        // 1. Check all days
        for (let g of f) {
            await expect(g).toBeVisible();
            await expect(g).toBeEnabled();
            await g.check();
            await expect(g).toBeChecked();
        }

        // 2. Uncheck Friday and Saturday
        for (let b of f.slice(-2)) {
            await b.uncheck();
            await expect(b).not.toBeChecked();
        }

        // 3. Toggle all: checked -> unchecked, unchecked -> checked
        for (let n of f) {
            if (await n.isChecked()) {
                await n.uncheck();
                await expect(n).not.toBeChecked();
            } else {
                await n.check();
                await expect(n).toBeChecked();
            }
        }

        // 4. Check Monday, Wednesday, Thursday (indexes 1, 3, 4)
        const indexes: number[] = [1, 3, 4];
        for (let m of indexes) {
            await f[m].check();
            await expect(f[m]).toBeChecked();
        }

        // 5. Check whether Friday is present
        const l: string = "Friday";
        let found: boolean = false;

        for (let p of d) {
            if (p === l) {
                found = true;
                break;
            }
        }

        if (found) {
            console.log("present");
        } else {
            console.log("not present");
        }

        // Real check on the page
        await expect(page.getByLabel(l, { exact: true })).toBeVisible();

        await browser.close();

    });

});
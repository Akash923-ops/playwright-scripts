

import { test, expect, Locator } from "@playwright/test";

test("Simple dialogue", async ({ page }) => {

    
// 1.Alert msg
    page.on("dialog", async (dialog) => {

        console.log("Dialog type:", dialog.type());

        expect(dialog.type()).toContain("alert");

        console.log("Dialog message:", dialog.message());

        expect(dialog.message()).toContain("I am an alert box!");

        await dialog.accept();

    });

    await page.goto("https://testautomationpractice.blogspot.com/");
    const a: Locator = page.locator("#alertBtn");

    await a.click(); // Open alert dialog

    await page.waitForTimeout(3000);

});


 

// 2. conformation dialogue


/*
test("confirmation dialogue", async ({ page }) => {

    page.on("dialog", async (dialog) => {

        console.log("dialogue type:", dialog.type());
        expect(dialog.type()).toContain("confirm");

        console.log("dialogue message:", dialog.message());
        expect(dialog.message()).toContain("Press a button!");

         dialog.accept();
        //await dialog.dismiss();
    });

    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.locator("#confirmBtn").click();

    //const text: string = await page.locator("#demo").innerText(); // You pressed Cancel! inspected
 const text: string = await page.locator("#demo").innerText();        // You pressed OK!    inspected


    console.log(text);

    //await expect(page.locator("#demo")).toHaveText("You pressed Cancel!");

await expect(page.locator("#demo")).toHaveText("You pressed OK!");
     await page.waitForTimeout(3000);

});

    */


// promt dialogue

/*test("prompt dialogue", async ({ page }) => {

    page.on("dialog", async (dialog) => {

        console.log("dialogue type:", dialog.type());
        expect(dialog.type()).toContain("prompt");

        console.log("dialogue:", dialog.message());
        expect(dialog.message()).toContain("Please enter your name:");

        expect(dialog.defaultValue()).toBe("Harry Potter");  // default

        await dialog.accept("john");  // Close by accepting
    });

    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.locator("#promptBtn").click();  // Open the prompt

    const text1: string = await page.locator("#demo").innerText();      // inspect after click ok

    console.log(text1);

    await expect(page.locator("#demo"))                   // inspected after click what msg comes             
        .toHaveText("Hello john! How are you today?");

    await page.waitForTimeout(5000);

});
*/






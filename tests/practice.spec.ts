
// import { test, expect, Locator, chromium } from "@playwright/test";

// test.describe("suit", () => {

//   test.only("test", async () => {
//      //test.setTimeout(60000);

//     const browser = await chromium.launch();
//     const context = await browser.newContext();
//     const page = await context.newPage();

//    await page.goto("https://www.letskodeit.com/practice", {
//      // waitUntil: "domcontentloaded",
//     });
//     console.log("Open pages:", context.pages().length);

// //     await expect(page).toHaveURL("https://www.letskodeit.com/practice");
  
// //     await expect(page).toHaveTitle("Practice Page");

// //     const f: Locator = page.locator("label[for='bmw']");
// //     console.log("BMW label:",f);
// //      const count=f.count();
// //                      const g:string[]=  await  f.allInnerTexts();
// //                      console.log("dsfs:", g)
// //                      for(let m of g )
// //                         {
// //     console.log("rdg:", m)

// //                         }                     

// //     const f1: Locator = page.getByRole("heading", { name: "Practice Page" });
  
// //     console.log("Heading:", f1);
// //  const count1=await f1.count();
// //                      const g1:string[]=  await  f1.allInnerTexts();
// //                      console.log("dsfs:", g1)
// //                      for(let m1 of g1 )
// //                         {
// //     console.log("rdg:", m1)

// //                         }         

// //     await expect(f1).toHaveText("Practice Page");



// //    const q:Locator= page.locator("input[id$='check']");

// //   const qq:string[]= await q.allInnerTexts();
// //   console.log(qq)
// //   const count3= await q.count();
// //   console.log(count3);
// //                const b:string[]= await       q.allInnerTexts();
// //                 for(let n of b)
// //                 {
// //                     console.log("jhhgh:",  n);

// //                 }


                

// // for(let i=0;i<count3; i++)
// // {

// //     const z= q.nth(i);

// //      const aa:string | null=   await   z.getAttribute("id")
// //       const bb:string | null= await                z.getAttribute("value")
// //      const vv:string | null=   await               z.getAttribute("type")

// //      console.log("ekjfjkghrjkgh:", `id:${aa}`, `value:${bb}`, `type${vv}`)




// //     }


// // const gg:Locator=page.locator("//legend[text()='Switch Window Example']");

// // await expect(gg).toHaveText("Switch Window Example")
// // await expect(gg).toBeVisible();
// // console.log("ejkfg:", gg)

// //  const bb:string= await gg.innerText();
// // console.log(bb);




// // const mm:Locator=page.locator("//legend[text()='Switch Tab Example']");

// // console.log(mm);
// // const rr:string= await mm.innerText();
// // console.log(rr);


// // const xx:Locator=page.locator("a[href='/home']");

// // console.log("Home links count:", await xx.count());
// // console.log(await xx.nth(0).innerText());

//   const radio: string[] = ["BMW", "Benz", "Honda"];

//     const dd: Locator[] = radio.map(index =>
//         page.getByLabel(index, { exact: true })
//     );

//     for (let e of dd) {

//         await e.check();

//         await expect(e).toBeChecked();

//         console.log(await e.isChecked());
//     }
  



//     await page.waitForTimeout(3000);

//     await browser.close();

//   });

// });
// import { test, expect } from "@playwright/test"

// test.only('dsf', async ({ page }) => {

//   await page.goto("https://www.letskodeit.com/practice")

//   // All radio buttons on the page (BMW, Benz, Honda)
//   const radios = page.getByRole("checkbox");

//   const total = await radios.count();
//   console.log("Total radios:", total);

//   for (let i = 0; i < total; i++) {

//     const radio = radios.nth(i);

//     await expect(radio).toBeVisible();
//     await expect(radio).toBeEnabled();

//     await radio.check();

//     await expect(radio).toBeChecked();

//     console.log("Radio button selected:", i + 1);



    
  



//   }
// })

/*
// checkbox
import { test, expect, Locator, chromium } from "@playwright/test";

test.describe("suit", () => {

    test.only('test', async () => {

        const browser = await chromium.launch({ headless: false });
        const context = await browser.newContext();
        const page = await context.newPage();

        await page.goto("https://www.letskodeit.com/practice");

        const days: string[] = ["BMW", "Benz", "Honda"];

        const f: Locator[] = days.map((name, i) =>
            page.getByRole("checkbox").nth(i)
        );

        // 1. Check all checkboxes
        for (let g of f) {
            await expect(g).toBeVisible();
            await expect(g).toBeEnabled();
            await g.check();
            await expect(g).toBeChecked();
            console.log("Checkbox selected");
        }

        // 2. Uncheck the last 2
        for (let h of f.slice(-2)) {
            await h.uncheck();
            await expect(h).not.toBeChecked();
        }

        // 3. Toggle: checked -> uncheck, unchecked -> check
        for (let a of f) {
            if (await a.isChecked()) {
                await a.uncheck();
                await expect(a).not.toBeChecked();
            } else {
                await a.check();
                await expect(a).toBeChecked();
            }
        }

        // 4. Check the 2nd and 3rd checkboxes (index 1 and 2)
        const hh: number[] = [1, 2];
        for (let v of hh) {
            await f[v].check();
            await expect(f[v]).toBeChecked();
        }

        // 5. Is "BMW" present in the list? (compare names, not locators)
        const jj: string = "BMW";
        for (let nn of days) {
            if (nn.includes(jj)) {
                console.log(nn, "-> present");
            } else {
                console.log(nn, "-> not present");
            }
        }

        await browser.close();
    });




    

});


*/


/*
import { test, expect, Locator, chromium } from "@playwright/test";

test.describe("suit", () => {

    test.fail('test', async () => {
        test.setTimeout(60000);

        const browser = await chromium.launch({ headless: false });
        const context = await browser.newContext();
        const page = await context.newPage();

        await page.goto("https://www.letskodeit.com/practice", { waitUntil: "domcontentloaded" });

        await page.locator("#carselect").selectOption("bmw");
        await page.locator("#carselect").selectOption({ value: "bmw" });
        await page.locator("#carselect").selectOption({ label: "Benz" });

        const g: Locator = page.locator("#carselect>option");

        const count = await g.count();
        console.log(count);

        const ff: string[] = (await g.allTextContents()).map(text => text.trim());

        for (let n of ff) {
            console.log(n);
            console.log(n.length);
        }

        let matched: boolean = false;

        for (let m of ff) {
            if (m.includes("BMW")) {
                console.log(m, "-> present");
                matched = true;
            } else {
                console.log(m, "-> not present");
            }
        }

        console.log("BMW found in dropdown:", matched);

        const bens: Locator = page.locator("#multiple-select-example");

        const bm: Locator = bens.locator("option");
        const l: string[] = await bm.allInnerTexts();

        // FIXED: "let matched: false;" is only a type, and "matched" is already declared above.
        // New variable with a real value:
        let appleMatched: boolean = false;

        for (let aw of l) {
            console.log(aw.length);
            console.log(aw);
            expect(aw.length).toBeGreaterThan(0);

            for (let aws of l) {
                const d: number = aws.length;
                if (aws.toLowerCase().includes("apple")) {
                    console.log(aws, "present");
                    appleMatched = true;          // FIXED: assign with "=", not "let matched: true"
                } else {
                    console.log(aws, "not matched");
                }
            }
        }   // FIXED: this loop was never closed

        console.log("Apple found in multi-select:", appleMatched);

        // MOVED OUT of the loop: the handler was being registered once per option
        // and must be registered BEFORE the clicks
        page.on("dialog", async (dialog) => {

            console.log("dialog type:", dialog.type());
            console.log("dialog msg:", dialog.message());

            if (dialog.type() === "alert") {
                expect(dialog.message()).toContain("share this practice page and share your knowledge");
            }

            await dialog.accept();
        });

        // 1. Trigger the alert
await page.getByPlaceholder("#name").fill("Playwright");
await page.locator("#alertbtn").click();

// 2. Trigger the confirm
await page.getByPlaceholder("#name").fill("selenium");
await page.locator("#confirmbtn").click();

        await browser.close();   // ADDED
    });   // FIXED: was "});" in the wrong place, braces now match

});


*/
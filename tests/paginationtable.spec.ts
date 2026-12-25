

import { test, expect, Locator } from "@playwright/test";

test("paginationtable", async ({ page }) => {

    await page.goto("https://datatables.net/examples/core/basic_init/zero_configuration.html");

    let hasmore = true;

    while (hasmore) {

        const raw: Locator[] = await page.locator("#example tbody tr").all();

        for (let row of raw) {
            console.log(await row.innerText());
        }

        const disable: Locator = page.locator(" button[aria-label='Next']");

        const a: string | null = await disable.getAttribute("class");

        if (a?.includes("disabled")) {
            hasmore = false;
        }
        else {
            await disable.click();
        }
    }

});


// // print the no of raws from a particular page

// test.only("particular page", async ({ page }) => {

//     await page.goto("https://datatables.net/examples/core/basic_init/zero_configuration.html");

//     const a: Locator = page.locator("#dt-length-0");

//     await a.selectOption({ label: "25" });

//     const v: Locator[] = await page.locator("#example tbody tr").all();

//     console.log(v.length);

//     expect(v.length).toBe(25);

// });

// // in search option search the 'particular word'

// test.only("particular page", async ({ page }) => {

//     await page.goto("https://datatables.net/examples/core/basic_init/zero_configuration.html");

//     const f: Locator = page.locator("#dt-search-0");

//     await f.fill("paul");

//     const b: Locator[] = await page.locator("#example tbody tr").all();

//     if (b.length > 1) {

//         let macthed = false;

//         for (let raw of b) {

//             const z: string = await raw.innerText();

//             console.log(z);

//             if (z.includes("paul")) {
//                 console.log("matched");
//               macthed  = true;
//                 break;
//             }
//         }

//     }
//     else {
//         console.log("not matched");
//     }

// });





//or 





import { test, expect, Locator } from "@playwright/test";

test.describe("suit", () => {

    test.only(`search for item `, async ({ page }) => {

        test.setTimeout(120000);
        page.setDefaultTimeout(10000);
        page.setDefaultNavigationTimeout(30000);
        await page.goto("https://datatables.net/examples/core/basic_init/zero_configuration.html");

        const a = page.locator("#dt-length-0");
        await a.selectOption({ label: "25" });
        await page.locator("#dt-search-0").fill("paul");

        let hasmore: boolean = true;

        while (hasmore) {                                   // while loop starts

            const row: Locator[] = await page.locator("table[id='example']>tbody>tr").all();

            console.log(row.length);
            expect(row.length).toBeLessThanOrEqual(25);

            if (row.length > 0) {
                let matched = false;
                for (let s of row) {

                    const g: string = await s.innerText();
                    console.log(g);
                    if (g.toLowerCase().includes("paul")) {

                        console.log("macthed");
                        matched = true;
                        break;
                    }
                    else {
                        console.log("not");
                    }
                }
            }

            const next = page.locator("button[aria-label='Next']");
            const n: string | null = await next.getAttribute("class");

            if (n?.includes("disabled")) {
                hasmore = false;                            // last page: stop
            }
            else {
                await next.click();                         // go to next page
            }

        }                                                   // while loop ends
    })
})

import { test, expect, Locator } from "@playwright/test";
test("dynamic table finding", async ({ page }) => {

    await page.goto("https://practice.expandtesting.com/dynamic-table");

    const table: Locator = page.locator(".table tbody");

    await expect(table).toBeVisible();

    // From Chrome process, get the load of CPU process

    // Find each row from the table
    const raw: Locator[] = await table.locator("tr").all();

    console.log(raw.length);

    expect(raw).toHaveLength(4);

    let price = "";

    for (let c of raw) {

        const e: string = await c.locator("td").nth(0).innerText();

        if (e === "Chrome") {

            price = await c.locator("td", {
                hasText: "%"
            }).innerText();

            console.log(e);
            console.log(price);

            break;
        }
    }

    const yellobox: string = await page.locator("#chrome-cpu").innerText();

    console.log("yellowbox:", yellobox);

    if (yellobox.includes(price)) {
        console.log("is equal");
    }
    else {
        console.log("not equal");
    }

    expect(yellobox).toContain(price);

    await page.waitForTimeout(3000);

});








test("dynamic table changes ", async ({ page }) => {
  await page.goto("https://practice.expandtesting.com/dynamic-table");

  // Find the row that contains "Chrome"
  const chromeRow = page.locator("table tbody tr", { hasText: "Chrome" });

  // Get the CPU value (the cell with a % sign) from that row
  const cpuInTable = await chromeRow.locator("td", { hasText: "%" }).innerText();

  // Get the value from the yellow box
  const cpuInYellowBox = await page.locator("#chrome-cpu").innerText();

  console.log("Table:", cpuInTable);
  console.log("Yellow box:", cpuInYellowBox);

  // Yellow box text should contain the table value
  expect(cpuInYellowBox).toContain(cpuInTable);
});





import { expect, Location, test } from "@playwright/test";

test.only("test1", async ({ page }) => {
    test.setTimeout(120000);
   await page.goto("https://practice.expandtesting.com/dynamic-table#google_vignette");

   page.setDefaultTimeout(10000);
   page.setDefaultNavigationTimeout(30000)

    const table=   page.locator("table[class='table table-striped']>tbody>tr",{hasText: "chrome"})
   const td=  (await table.locator("td", {hasText: "%"}).innerText()).trim();


  const v= (await page.locator("p[id='chrome-cpu']").innerText()).trim();

console.log(td)
console.log(v)
expect(v).toContain(td);



 

   const mbps=   table.locator("td", {hasText: "Mbps"});
    const MB=   table.locator("td", {hasText: "MB"});
     const cc=   table.locator("td", {hasText: "MB/s"});

     const a:string[]= await            mbps.allInnerTexts();  
     
    
          for( let vg of a)
          {
             console.log(vg);
             expect(vg).toMatch(/mb/i)
           

          }



           const a1:string[]= await            MB.allInnerTexts();  
     
    
          for( let vg1 of a1)
          {
             console.log(vg1);
             expect(vg1).toMatch(/mb/i)
           

          }


   const a2:string[]= await            cc.allInnerTexts();  
     
    
          for( let vg3 of a2)
          {
             console.log(vg3);
             expect(vg3).toMatch(/mb/i)
           

          }



await page.waitForTimeout(30000)

})
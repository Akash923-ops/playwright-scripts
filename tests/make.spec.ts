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
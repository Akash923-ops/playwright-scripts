//import { test, expect, Locator } from "@playwright/test";

/*test("verify the xpath", async ({ page }) => {

    await page.goto("https://demowebshop.tricentis.com/login");

    // 1. Relative XPath
     page.locator("//input[@value='Search store']");

    expect( page.locator("//input[@value='Search store']"))



    // 2. Absolute XPath
    //const absolute: Locator = page.locator("xpath=/html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/a[1]/img[1]");

    //await expect(absolute).toBeVisible();

  //3. CONTAINS
   
     const procudts:Locator=Page.locator("//h2/a[contains(@href, "internet")]");

     const counts:number = p await rocudts.count(); // count
     console.log("no of interner:"+ counts) //
     expect(counts).toBeGreaterThan(0);   // 

     //console.log(await procudts.textContent()); // it work when there is signle elements
     // multiple products
     console.log("first procucts:"+ await procudts. first().textContent()); 
     console.log("last procucts:"+ await procudts.last().textContent()); 
     console.log("nth procucts:"+ await procudts.nth(2).textContent()); 

    const productsTitle: String[] = await page.allTextContents(); // return the group of elements
    console.log("all forma in arrays:"+ productsTitle)

    for(let pt of productsTitle)
    {
        console.log(pt)
    }

// 4. start-with -- return multiple valuw with start name

 const build:Locator=page.locator("//h2/a[starts-with(@href, '/25-virtual-gift-card')]")

       const number: await build.count();
       console.log("no of products:"+ number)
       await expect(number).toBeGreaterThan(0);

       //5.  text()

        const a:Locator=page.locator("//a[text()="Register"]");
        await expect(a).toBeVisible();


        // 6. last()

         //div[@class="column follow-us"]//li[last()]
         //div[@class="column follow-us"]//li [position()=1]
         //div[@class="column follow-us"]//li[1] or [2]
        const last:Locator=page.locator ("div[@class="column follow-us"]//li[last()]")
await expect(last).toBeVisible();
console.log("last content:"+ await  last.textContent())

      //7.  position

      const position:Locator=page.locator ("div[@class="column follow-us"]//li[position()=1]")
await expect(last).toBeVisible();
console.log("last content:"+ await  postion.textContent())
});
*/


/*
//1. Relative Xpath
import { test, expect, Locator } from "@playwright/test";

test("xpath", async ({ page }) => {

    const relative: Locator = page.locator("//input[@class='search-box-text ui-autocomplete-input']");

    await expect(relative).toBeVisible();



});
        */


// 2.  contains
/*
import { test, expect, Locator } from "@playwright/test";

test("xpath", async ({ page }) => {

    const products: Locator = page.locator("//h2/a[contains(@href, 'computer')]");

    const number = await products.count();

    expect(number).toBeGreaterThan(0);

    const Title: string[] = await products.allTextContents();

    console.log("all text:" + Title);

    for (let pt of Title) {
        console.log(pt);
    }

});
 */

// 3.  Starts-with


/*test("xpath", async ({ page }) => {

    const products: Locator = page.locator("//h2/a[starts-with(@href, '/build')]");

    const number = await products.count();

    expect(number).toBeGreaterThan(0);

});


// 5. text()


test("xpath", async ({ page }) => {

    const products: Locator = page.locator("//a[text()='Register']");

    await expect(products).toBeVisible();

});


// 6. last()

         //div[@class="column follow-us"]//li[last()]
         //div[@class="column follow-us"]//li [position()=1]
         //div[@class="column follow-us"]//li[1] or [2]
       const last: Locator = page.locator("//div[@class='column follow-us']//li[last()]");

await expect(last).toBeVisible();

console.log("last content:" + await last.textContent());


      //7.  position

     const position: Locator = page.locator("//div[@class='column follow-us']//li[position()=1]");

await expect(position).toBeVisible();

console.log("last content:" + await position.textContent());

});
*/





// import { test, expect, Locator } from "@playwright/test";

// test("test", async ({ page }) => {

//     await page.goto("https://demowebshop.tricentis.com/");

//     page.locator("//a[text()='Register']").click();       // XPath
//     page.locator("a[href='/register']").click();          // CSS

//     //expect(page).toBeVisible();


//     // ==========================================
//     // CONTAINS - XPATH AND CSS
//     // ==========================================

//     const products: Locator = page.locator("//h2/a[contains(@href,'computer')]"); // XPath - Contains

//     const productsCSS: Locator = page.locator("a[href*='computer']");             // CSS - Contains

//     const count = await products.count();

//     console.log("No of Products:", count);

//     console.log(await products.nth(1).innerText());
//     console.log(await products.nth(2).innerText());

//     const a: string[] = await products.allTextContents();

//     console.log(a);

//     for (let s of a) {
//         console.log(s);
//     }


//     // ==========================================
//     // STARTS-WITH - XPATH AND CSS
//     // ==========================================

//     const products1: Locator = page.locator("//h2/a[starts-with(@href,'/build')]"); // XPath - Starts-with

//     const productsCSS1: Locator = page.locator("a[href^='/build']");                 // CSS - Starts-with

//     const count1 = await products1.count();

//     console.log("No of Account:", count1);

//     console.log(await products1.nth(1).innerText());
//     console.log(await products1.nth(2).innerText());

//     const b: string[] = await products1.allTextContents();

//     console.log(b);

//     for (let s of b) {
//         console.log(s);
//     }


//     // ==========================================
//     // ENDS-WITH - XPATH AND CSS
//     // ==========================================

//     const end: Locator = page.locator(
//         "//h2/a[ends-with(@href,'computer')]"); // XPath - Ends-with alternative (XPath 1.0)

//     const endCSS: Locator = page.locator("a[href$='computer']"); // CSS - Ends-with

//     const count2 = await end.count();

//     console.log("No of Account:", count2);

//     console.log(await end.nth(1).innerText());
//     console.log(await end.nth(2).innerText());

//     const c: string[] = await end.allTextContents();

//     console.log(c);

//     for (let s of c) {
//         console.log(s);
//     }


//     // ==========================================
//     // FOLLOW-US - XPATH
//     // ==========================================

//     page.locator("//div[@class='column follow-us']");                       // XPath - Parent

//     page.locator("//div[@class='column follow-us']//ul/li[last()]");        // XPath - Last

//     page.locator("//div[@class='column follow-us']//ul/li[position()=1]"); // XPath - First


//     // ==========================================
//     // FOLLOW-US - CSS
//     // ==========================================

//     page.locator("div[class='column follow-us'] > ul > li:nth-child(2)"); // CSS - Second

//     page.locator("div[class='column follow-us'] > ul > li:first-child"); // CSS - First

//     page.locator("div[class='column follow-us'] > ul > li:last-child");  // CSS - Last

// });

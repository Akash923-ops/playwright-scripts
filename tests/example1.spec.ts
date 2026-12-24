
// import { test, expect, Locator, chromium } from "@playwright/test";

// test.describe("suite for code", () => {

//   test.only("test for code", async () => {
//    test.setTimeout(120000);

//     const browser = await chromium.launch();
//     const context = await browser.newContext();
//     const page = await context.newPage();
//  page.setDefaultTimeout(10000);
//   page.setDefaultNavigationTimeout(30000); 
//    await page.goto("https://demowebshop.tricentis.com/", { waitUntil: "domcontentloaded" });
//     await expect(page).toHaveTitle("Demo Web Shop");
//     await expect(page).toHaveURL("https://demowebshop.tricentis.com/");
//     console.log(context.pages().length);

//     const login: Locator = page.locator("a[href='/login']");
//     await login.click();
//     await expect(login).toBeVisible();
//     await expect(login).toHaveRole("link");
//     await expect(login).toHaveClass("ico-login");
//     await expect(page).toHaveTitle("Demo Web Shop. Login");
//     await expect(page).toHaveURL("https://demowebshop.tricentis.com/login");
//     console.log(await login.innerText());
//     console.log(await login.getAttribute("class"));

//     const name: Locator = page.locator("#small-searchterms");
//     await name.fill("rahul");
//     await expect(name).toHaveValue("rahul");
//     await expect(name).toHaveId("small-searchterms");
//     console.log(await name.getAttribute("id"));
//     console.log(await name.inputValue());

//     const search: Locator = page.locator("input[class='button-1 search-box-button']");
//     await expect(search).toHaveClass("button-1 search-box-button");
//     console.log(await search.getAttribute("class"));
//     console.log(await search.inputValue());
//     await search.click();

//     // back to the home page before finding the product
//     await page.goto("https://demowebshop.tricentis.com/");

//     const co: Locator = page.locator(".product-title a[href='/build-your-cheap-own-computer']");
//     expect(co.first()).toBeVisible();
//      const co1=await co.count();
//      for(let i=0;i<co1;i++)
//      {
// console.log(co.nth(i).innerText())


//      }


//     await expect(co).toHaveRole("link");
//     console.log(await co.innerText());
//     console.log(await co.getAttribute("href"));
//     console.log(await co.count());

    
//     const all:string[]=(await co.allTextContents()).map(test=>test.trim())
//     for(let al of all)
//     {
//  console.log(al);

//     }


//  const products:Locator=page.locator(".product-title a[href*='computer']");
//  await expect(products.first()).toBeVisible()
//      const count=  await products.count();
//      console.log(count);

//  for(let i=0;i<count;i++)
//  {

//   console.log(await products.nth(i).innerText())


//  }
  

//  const end:Locator=page.locator(".product-title a[href$='computer']");
//  expect(end.first()).toBeVisible();

//  const cou1=await end.count();
//  console.log(cou1)

//  for(let i=0;i<cou1; i++)
//  {

//   console.log(await end.nth(i).innerText())
//  }

//   const g: Locator = page.locator("div[class='column follow-us']>ul>li");
// await expect(g.first()).toBeVisible();

// const cc: number = await g.count();
// console.log(cc);

// const fo: string[] = await g.allInnerTexts();

// for (const cv of fo) {
//   console.log(cv);
// }

//  const aa:Locator=page.locator(" div[class='footer-menu-wrapper']>div:nth-child(3)>ul>li");
//  expect(aa.first()).toBeVisible()
//   const a:string[]=(await aa.allTextContents()).map(test=>test.trim())

// {

//   for(let nn of a)
//   {

//     console.log(nn)
//   }
// }
//     await browser.close();
//   });
// });

// import { test, expect, Locator, chromium } from "@playwright/test";

// test.describe('suit for practice', () => {

//   test('test for example', async () => {
//     test.setTimeout(120000);

//     const browser = await chromium.launch();
//     const context = await browser.newContext();
//     const page = await context.newPage();
//     page.setDefaultTimeout(10000);
//     page.setDefaultNavigationTimeout(30000);

//     // Home page
//     await page.goto("https://demowebshop.tricentis.com/");
//     console.log(context.pages().length);
//     await expect(page).toHaveURL("https://demowebshop.tricentis.com/");
//     await expect(page).toHaveTitle("Demo Web Shop");

//     const logo: Locator = page.locator("img[alt='Tricentis Demo Web Shop']");
//     await expect(logo).toBeVisible();
//     console.log(await logo.getAttribute("alt"));

//     // Register
//     const register: Locator = page.locator("a[href='/register']");
//     await register.click();
//     await expect(register).toHaveText("Register");
//     await expect(register).toContainText("Reg");
//     await expect(register).toHaveClass("ico-register");
//     await expect(register).toHaveRole("link");
//     console.log(await register.getAttribute("href"));
//     await expect(page).toHaveTitle("Demo Web Shop. Register");
//     await expect(page).toHaveURL("https://demowebshop.tricentis.com/register");

//     // Shopping cart
//     const sho = page.locator("#topcartlink span.cart-label");
//     await sho.click();
//     await expect(sho).toHaveText("Shopping cart");
//     await expect(sho).toContainText("Shop");
//     console.log(await sho.innerText());

//     // Wishlist
//     const label = page.locator("a.ico-wishlist span.cart-label");
//     await label.click();
//     await expect(label).toHaveText("Wishlist");
//     await expect(label).toContainText("Wish");
//     await expect(label).toHaveClass("cart-label");
//     await expect(page).toHaveTitle("Demo Web Shop. Wishlist");
//     console.log(await label.getAttribute("class"));

//     // Books
//     const book = page.locator("ul[class='top-menu'] a[href='/books']");
//     await book.first().click();

//     // Search
//     const se = page.locator("input[id='small-searchterms']");
//     await se.fill("rahul");
//     await expect(se).toHaveValue("rahul");
//     await expect(se).toHaveId("small-searchterms");

//     const search = page.locator("input[class='button-1 search-box-button']");
//     await search.click();
//     await expect(page).toHaveTitle("Demo Web Shop. Search");
//     await expect(search).toHaveText("Search");
//     await expect(search).toContainText("Sea");
//     console.log(await search.inputValue());
//     console.log(await search.getAttribute("class"));

//     // Back to home page for computers
//     await page.goto("https://demowebshop.tricentis.com/");

//     const co = page.locator("h2[class='product-title'] a[href='/build-your-cheap-own-computer']");
//     console.log(await co.count());

//     const co1 = page.locator("h2[class='product-title'] a[href*='computer']");
//     await expect(co1.first()).toBeVisible();

//     const count1 = await co1.count();
//     console.log(count1);

//     for (let i = 0; i < count1; i++) {
//       console.log(await co1.nth(i).innerText());
//     }

//    const end= page.locator("h2[class='product-title'] a[href$='computer']")
//    await expect(end.first()).toBeVisible();
//        const count2= await      end.count();
//        console.log(count2);

//        for(let i=0;i<count2;i++)
//        {

//         console.log(await end.nth(i).innerText());
//        }


//      const start=  page.locator("h2[class='product-title'] a[href^='/build']");
//     await  expect(start.first()).toBeVisible();

//        const cou4= await     start.count();
//       console.log(  await start.allInnerTexts())

//    const follow=page.locator("div[class='column follow-us']>ul>li");
//    await expect(follow.first()).toBeVisible();

//     console.log(follow);

//          console.log(await follow.allInnerTexts());
 





//     await browser.close();
//   });

// });


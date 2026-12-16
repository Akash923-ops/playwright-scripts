
// Autowaiting
/* whenever we perform some actiones it will do some certain actionability checks once actionability checkes
passed then only the main action will be  performed
   */ 

// Assertion:-  is used to verify the something on the wepage weither its pass or faill

// 1. Auto retriving:- it will follow the timeouts, it will on locator and page, it will follow the asyncronous 
// need to use await 

//2 . non auto retriving:- it will not follow the timeout, it will work on valuse based, it will not follow
// asynconous so no need to use await        

import { test, expect, Locator } from "@playwright/test"

/*test("Autowaiting", async ({ page }) => {

//test.setTimeout(50000) // locally 
// set.slow() -- 30sec to 90 sec (triplle time)

    await page.goto("https://demowebshop.tricentis.com/");

    await expect(page).toHaveURL("https://demowebshop.tricentis.com/");

    // Autowaiting -- Assertion (maximum 5 seconds)
    const store: Locator = page.locator(".topic-html-content-header",{timeout:50000});  //welcome to store

    await expect(store).toBeVisible({timeout:50000});

    // Autowaiting for Actions (maximum 3 seconds)
    await page.locator("#small-searchterms").fill("search",{force:true});   // search button --force action(it will not do actionability check)

    await page.locator("input[type='submit']").click({force:true});

});

*/


/*
test("Assertion", async ({ page }) => {

    // 1. Auto retrying assertions

    await page.goto("https://demowebshop.tricentis.com/");

    await expect(page).toHaveURL("https://demowebshop.tricentis.com/");

    const wellcome: Locator = page.locator(".topic-html-content-header");

    await expect(wellcome).toBeVisible();

    await expect(page.locator("div[class='product-grid home-page-product-grid']"))
        .toContainText("Featured products");


    // 2. Non-auto retrying assertions

    const title = await page.title();

    expect(title.includes("Welcome")).toBeTruthy();

    const W1: string = await wellcome.textContent() ?? "";

    expect(W1).toContain("Welcome");


    // 3. Negative matcher (applicable for both auto or non-auto retrying)

    await expect(wellcome).not.toBeVisible();

    expect(W1).not.toContain("Welcome");

});

*/








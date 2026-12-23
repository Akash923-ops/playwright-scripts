

// import { test, expect, Locator } from "@playwright/test"

// test("Hard vs Soft Assertion", async({page}) => {


    // Hard Assertion (if one assertion got fails it wont proceed further)
    /*await page.goto("https://demowebshop.tricentis.com/");

    await expect(page).toHaveTitle("Demo Web Shop");
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/");

    const shop: Locator = page.locator("img[alt='Tricentis Demo Web Shop']");
    await expect(shop).toBeVisible();
                                 */

    // soft assertion

    /*await page.goto("https://demowebshop.tricentis.com/");

    await expect.soft(page).toHaveTitle("Demo Web Shop2");    //fail
    await expect.soft(page).toHaveURL("https://demowebshop.tricentis.com/");

    const shop: Locator = page.locator("img[alt='Tricentis Demo Web Shop']");
    await expect.soft(shop).toBeVisible();



    await page.waitForTimeout(30000)

});



one test and one assertion(expect) go with Headers

multiple test with multiple assertion(expect) go with soft
*/
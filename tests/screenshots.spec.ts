//for this method when we mentiond folder then screenshots shown in folder


import { test, expect, Locator } from "@playwright/test";

test("screenshots", async ({ page }) => {

    await page.goto("https://demowebshop.tricentis.com/");

    const timestamp = Date.now();

    await page.screenshot({path: 'screenshots/' + 'homepage' + timestamp + '.png'});

    await page.screenshot({path: 'screenshots/' + 'fullpage' + timestamp + '.png', fullPage: true});

    // const logo: Locator = page.locator("//img[@alt='Tricentis Demo Web Shop']");
    // await logo.screenshot({path: 'screenshots/' + 'logo' + timestamp + '.png'});

    // or

    await page.locator("//img[@alt='Tricentis Demo Web Shop']").screenshot({path: 'screenshots/' + 'logo' + timestamp + '.png'});

});



// this screenshots shows in test-results

test.only('test', async ({ page }) => {
  await page.goto('https://demoblaze.com/');
  await expect(page.getByRole('link', { name: 'PRODUCT STORE' })).toBeVisible();
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').click();
  await page.locator('#loginusername').fill('pavanol');
  await page.locator('#loginpassword').click();
  await page.locator('#loginpassword').fill('test@123xa');   //fail
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
  await expect(page.locator('#nameofuser')).toContainText('Welcome pavanol');
  await page.getByRole('link', { name: 'Log out' }).click();
});





// test("screenshots", async ({ page }) => {

//     await page.goto("https://demowebshop.tricentis.com/");

//     const timestamp = Date.now();

//     // Homepage screenshot
//     await page.screenshot({
//         path: `screenshots/homepage${timestamp}.png`
//     });

//     // Full page screenshot
//     await page.screenshot({
//         path: `screenshots/fullpage${timestamp}.png`,
//         fullPage: true
//     });

//     // Logo screenshot
//     const logo: Locator = page.locator("//img[@alt='Tricentis Demo Web Shop']");

//     await logo.screenshot({
//         path: `screenshots/logo${timestamp}.png`
//     });

// });

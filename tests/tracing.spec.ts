/*
3. ways to create a trace file(.zip)
-------------------------------
1. using playwright.config.ts  (trace:on or "trace on failure")          ---npx playwright show-report (to view)
2. using command 
        npx playwright test tests/tracing.spec.ts --headed --trace on ()      --npx playwright show-report(to view)
3. code (programoficially)       ---npx playwright show-trace trace file name  (to view)
                                ---- https://trace.playwright.dev/     (to view)

To View trace file(3 ways)
-----------------------------
1. from html file  -->click on trace.zip                              --  npx playwright show-report
2. through command -- npx playwright show-trace trace file name       --  npx playwright show-report
3. utility --->   https://trace.playwright.dev/     (drag and drop file)


trace viewer is ui tool
*/


import{test, expect} from "@playwright/test"

test('test', async ({ page }) => {
  await page.goto('https://demoblaze.com/');
  await expect(page.getByRole('link', { name: 'PRODUCT STORE' })).toBeVisible();
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').click();
  await page.locator('#loginusername').fill('pavanol');
  await page.locator('#loginpassword').click();
  await page.locator('#loginpassword').fill('test@123');     
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
  await expect(page.locator('#nameofuser')).toContainText('Welcome pavanol');
  await page.getByRole('link', { name: 'Log out' }).click();
});



// test.only('test1', async ({ page, context }) => {

//     await context.tracing.start({ screenshots: true, snapshots: true });

//     await page.goto('https://demoblaze.com/');
//     await expect(page.getByRole('link', { name: 'PRODUCT STORE' })).toBeVisible();

//     await page.getByRole('link', { name: 'Log in' }).click();
//     await page.locator('#loginusername').click();
//     await page.locator('#loginusername').fill('pavanol');
//     await page.locator('#loginpassword').click();
//     await page.locator('#loginpassword').fill('test@123');     // failed

//     await page.getByRole('button', { name: 'Log in' }).click();

//     await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
//     await expect(page.locator('#nameofuser')).toContainText('Welcome pavanol');

//     await page.getByRole('link', { name: 'Log out' }).click();

//     await context.tracing.stop({ path: 'TrackEvent.zip' });

// });

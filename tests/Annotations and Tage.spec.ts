/*
only
skip
fail
fixme
slow


annotation will work for the test wise and group wise work but not recommended
*/




import { test, expect } from "@playwright/test";

/*
test.only("test1", async ({ page }) => {
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
});

test.skip("test12", async ({ page }) => {
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
});

test("test3", async ({ page, browserName }) => {
    test.skip(browserName === "chromium", "skip the chromium");

    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
});

test.fail("test4", async ({ page }) => {
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
});

test.fixme("test5", async ({ page }) => {
    await page.goto("https://www.google.com/");
    // await expect(page).toHaveTitle("Google");
});

test("test6", async ({ page }) => {
    test.slow();

    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
});
*/





//Tags

/*
1. Run All the Sanity test:
 npx playeright test tests/filename.spc.ts --grep "@sanity"

2. Run All the regression test:
  npx playeright test tests/filename.spc.ts --grep "@regression"

3.Run test which are belongsa to the sanity and regression test

npx playeright test tests/filename.spc.ts --grep "(?=.*@sanity)(?=.*@regression)"

4. run the test which is belongs to either sanity or regression test

npx playeright test tests/filename.spc.ts --grep "@sanity|@regression"

5. Run the sanity test which are not belongs to regression test

px playeright test tests/filename.spc.ts --grep "@sanity" --grep-invert "@regression"


*/


/*
test("test1", { tag: '@sanity' }, async ({ page }) => {

    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");

});

test("regration", { tag: '@regression' }, async ({ page }) => {

    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");

    await page.locator(".w5hRs").click();

});

test("both", { tag: ['@sanity', '@regression'] }, async ({ page }) => {

    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");

    await page.locator(".w5hRs").click();

    //await page.locator("text=Popular on the Google Store.").toHaveText("Popular on the Google Store.");

});
*/
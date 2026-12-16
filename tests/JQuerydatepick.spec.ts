
import { test, expect, Locator, Page } from "@playwright/test";

/*async function selectdate(
    TargetYear: string,
    TargetMonth: string,
    TargetDate: string,
    page: Page,
    isfuture: boolean
) {

    while (true) {

        const Year = await page.locator(".ui-datepicker-year").innerText();
        const Month = await page.locator(".ui-datepicker-month").innerText();

        if (Year === TargetYear && Month === TargetMonth) {
            break;
        }

        if (isfuture) {
        await page.locator(".ui-datepicker-next").click();  // furure
        }
        else {
            await page.locator(".ui-datepicker-prev").click(); // past
        }
    }

    const date1: Locator[] = await page.locator(
        ".ui-datepicker-calendar tbody tr td"
    ).all();

    for (let dt of date1) {

        const datetext = await dt.innerText();

        if (datetext === TargetDate) {

            await dt.click();
            break;
        }
    }
}

test("jquery", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    // First approach
    const datepick: Locator = page.locator("#datepicker");

    await expect(datepick).toBeVisible();

    // Fill method
    // await datepick.fill("04/12/2026");

    // Second approach
    await datepick.click();

    // fuure target date
    // const year = "2027";
    // const month = "December";
    // const date = "4";

    // past target date
    
    const year = "2025";
    const month = "December";
    const date = "4";
                     
    //await selectdate(year, month, date, page, true);
    await selectdate(year, month, date, page, false);

    const expecteddate = "12/04/2025";  //mm/dd//year

    await expect(datepick).toHaveValue(expecteddate);

    await page.waitForTimeout(3000);

});
*/

   


async function name(
    TargetYear: string,
    TargetMonth: string,
    TargetDate: string,
    page: Page,
    isfuture: boolean
) {

    while (true) {

        const Curentmonth: string = await page.locator(".ui-datepicker-month").innerText();
        const Curentyear: string = await page.locator(".ui-datepicker-year").innerText();

        if (Curentyear === TargetYear && Curentmonth === TargetMonth) {
            break;
        }

        if (isfuture) {
            await page.locator(".ui-datepicker-next").click();
        }
        else {
            await page.locator(".ui-datepicker-prev").click();
        }
    }

    const date1: Locator[] = await page.locator(".ui-datepicker-calendar tbody tr td").all();

    for (let dt of date1) {

        const d = await dt.innerText();

        if (d === TargetDate) {
            await dt.click();
            break;
        }
    }
}

test("datepickup", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const fill: Locator = page.locator("#datepicker");

    await expect(fill).toBeVisible();

    // await fill.fill("04/12/2026");
    await fill.click();

    //
    const Year = "2027";
    const month = "December";
    const date = "04";

    await name(Year, month, date, page, true);

    const expectdate = "12/04/2027";

    await expect(fill).toHaveValue(expectdate);

    await page.waitForTimeout(3000);

});




import { test, expect, Locator } from "@playwright/test";

test("boostarpdate pick", async ({ page }) => {

    await page.goto("https://www.booking.com/index.en-gb.html");

    await page.getByTestId("searchbox-dates-container").click();

    // check in date
    const Yaer = "2027";
    const month = "December";
    const date = "04";

    while (true) {

        const yearmonth: string = await page.locator("#bui-calendar-month-2026-11").nth(0).innerText();

        const year = yearmonth.split(" ")[0];
        const currentmonth = yearmonth.split(" ")[1];

        if (year === Yaer && currentmonth === month) {
            break;
        }

        await page.locator("button[aria-label='Next month']").click();

    }

    const d: Locator[] = await page.locator(".b8fcb0c66a tbody tr td").all();

    let checdate = false;

    for (let dt of d) {

        const a = await dt.innerText();

        if (a === date) {

            await dt.click();

            checdate = true;
            break;
        }
    }

    console.log("Date selected:", checdate);

});

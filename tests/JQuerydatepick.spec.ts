
import { test, expect, Locator,chromium, Page } from "@playwright/test";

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

    // future target date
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
  targetyear: string,
  targetmonth: string,
  targetdate: string,
  page: Page,
  isfuture: boolean
) {
  while (true) {
    const month = await page.locator('.ui-datepicker-month').innerText();
    const year = await page.locator('.ui-datepicker-year').innerText();

    if (year === targetyear && month === targetmonth) {
      break;
    }

    if (isfuture) {
      await page.locator('.ui-datepicker-next').click();
    } else {
      await page.locator('.ui-datepicker-prev').click();
    }
  }

  const t = await page.locator('.ui-datepicker-calendar a').all();

  for (const a of t) {
    const b = await a.innerText();

    if (b === targetdate) {
      await a.click();
      break;
    }
  }
}

test.describe('test suit for practice', () => {

  test('test for practice', async () => {
    test.setTimeout(120000);

    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    page.setDefaultTimeout(10000);
    page.setDefaultNavigationTimeout(30000);

    await page.goto('https://testautomationpractice.blogspot.com/');

    const page1 = context.pages();
    console.log(page1.length);
    console.log(page1[0].url());
    console.log(await page1[0].title());

    await expect(page).toHaveURL('https://testautomationpractice.blogspot.com/');
    await expect(page).toHaveTitle('Automation Testing Practice');

    const a = page.locator('#datepicker');
    await a.click();   // open the calendar

    await name('2027', 'December', '31', page, true);

    const ex = '12/31/2027';
    await expect(a).toHaveValue(ex);
    console.log('Selected date:', await a.inputValue());

    await page.waitForTimeout(3000);
    await browser.close();
  });
});









// Future

test.describe("suit date pickup", async () => {

    test('date pickup', async () => {

        const browser = await chromium.launch({ headless: false });

        const context = await browser.newContext();

        const page = await context.newPage();

        await page.goto("https://testautomationpractice.blogspot.com/");

        const date: Locator = page.locator("#datepicker");
        const year: number = 2027;
        const month: string = "12";
        const date1: number = 20;

        // 1. Type the date (format: mm/dd/yyyy)
        await date.fill(`${month}/${date1}/${year}`);

        const b: string = await date.inputValue();
        console.log("sdgsg:", b);
        expect(b).toBe("12/20/2027");

        // 2. Open the calendar and move forward with the Next arrow
        await date.click();
        await page.locator(".ui-datepicker-next").click();

       
        await browser.close();

    });

});

// Past


test.describe("suit jequery", async () => {

    test('Jquery', async () => {

        const browser = await chromium.launch({ headless: false });

        const context = await browser.newContext();

        const page = await context.newPage();

        await page.goto("https://testautomationpractice.blogspot.com/");

        const date: Locator = page.locator("#datepicker");
        const year: number = 2025;
        const month: string = "12";
        const date1: number = 20;

        // 1. Type the date (format: mm/dd/yyyy)
        await date.fill(`${month}/${date1}/${year}`);

        const b: string = await date.inputValue();
        console.log("sdgsg:", b);
        expect(b).toBe("12/20/2025");

        // 2. Open the calendar and move forward with the Next arrow
        await date.click();
        await page.locator(".ui-datepicker-prev").click();

       
        await browser.close();

    });

});

// past and future



async function select(
    targetyear: number,
    targetmonth: string,
    targetdate: number,
    page: Page,
    isfuture: boolean
) {

    // Move Next/Prev until the calendar shows the target month and year
    while (true) {
        const year: string = await page.locator(".ui-datepicker-year").innerText();
        const month: string = await page.locator(".ui-datepicker-month").innerText();

        if (Number(year) === targetyear && month === targetmonth) {
            break;
        }

        if (isfuture) {
            await page.locator(".ui-datepicker-next").click();
        } else {
            await page.locator(".ui-datepicker-prev").click();
        }
    }

    // Pick the day
    const d: Locator[] = await page.locator(".ui-datepicker-calendar>tbody>tr>td").all();

    for (let v of d) {
        const z: string = await v.innerText();
        if (z.trim() === String(targetdate)) {
            await v.click();
            break;
        }
    }
}

test.describe("suit", async () => {

    test('login with', async () => {

        const browser = await chromium.launch({ headless: false });

        const context = await browser.newContext();

        const page = await context.newPage();

        await page.goto("https://testautomationpractice.blogspot.com/");

        const date: Locator = page.locator("#datepicker");
        const year: number = 2027;
        const month: string = "December";
        const date1: number = 20;

        await date.click();   // open the calendar first

        await select(year, month, date1, page, true);

        const expectdate: string = "12/20/2027";
        expect(await date.inputValue()).toBe(expectdate);

        await browser.close();

    });

});
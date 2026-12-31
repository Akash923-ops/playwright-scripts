
import { test, expect, chromium, Page } from '@playwright/test';

async function name(
  targetyear: string,
  targetmonth: string,
  targetdate: string,
  page: Page,
  isfuture: boolean
) {
  while (true) {
    const month = await page.locator("span[class='ui-datepicker-month']").innerText();
    const year = await page.locator("span[class='ui-datepicker-year']").innerText();

    if (year === targetyear && month === targetmonth) {
      break;
    }

    if (isfuture) {
      await page.locator('.ui-datepicker-next').click();
    } else {
      await page.locator('.ui-datepicker-prev').click();
    }
  }

  const t = await page.locator("table[class='ui-datepicker-calendar'] a").all();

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
        console.log('Selected date:', await a.inputValue());

    await name('2027', 'December', '31', page, true);

    const ex = '12/31/2027';
    await expect(a).toHaveValue(ex);


        console.log('Selected date:', await a.inputValue());
    await page.waitForTimeout(3000);
    await browser.close();
  });
});
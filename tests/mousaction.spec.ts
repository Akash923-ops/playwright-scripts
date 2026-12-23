
import { test, expect,Page,Locator } from "@playwright/test";

// // Mouse hover
// test('mouse hover', async ({ page }) => {

//     await page.goto("https://www.letskodeit.com/practice", {
//         waitUntil: "domcontentloaded",
//         timeout: 60000
//     });

//     await page.locator("#mousehover").hover();

//     await page.waitForTimeout(2000);

// });

// // Mouse over and click Reload
// test("mouse over inside the element", async ({ page }) => {

//     await page.goto("https://www.letskodeit.com/practice", {
//         waitUntil: "domcontentloaded"
//     });

//     await page.locator("#mousehover").hover();

//     const reload = page.getByRole('link', { name: 'Reload' });

//     await reload.click();

//     const c: string = await reload.innerText();

//     console.log("Clicked element:", c);

//     const f: string = "Reload";

//     if (c.includes(f)) {
//         console.log("Element is present");
//     }
//     else {
//         console.log(c, "not present");
//     }

// });

// // Mouse left click
// test("mouse left click", async ({ page }) => {

//     await page.goto("https://www.flipkart.com/");

//     await page.locator("input[name='q']").click({ button: 'left' });

//     console.log("Left click performed on search box");

// });

// // Mouse right click
// test("mouse right click", async ({ page }) => {

//     await page.goto("https://www.flipkart.com/");

//     await page.locator("input[name='q']").click({ button: 'right' });

//     console.log("Right click performed on search box");

// });

// // Mouse double click
// test("mouse double click", async ({ page }) => {

//     await page.goto("https://omayo.blogspot.com/");

//     await page.locator("#testdoubleclick").dblclick();

//     console.log("Double click performed on the element");

// });

// test('drag and drop', async ({ page }) => {

//     await page.goto('https://jqueryui.com/droppable/');

//     const dragelement = page.locator('iframe').contentFrame().getByText('Drag me to my target');

//     const dropelement = page.locator('iframe').contentFrame().getByText('Drop here');

//     await dragelement.dragTo(dropelement);


// })


// test('drap and drop mouse hour', async ({ page }) => {

//     await page.goto('https://jqueryui.com/droppable/');

//     const dragelement = page.locator('iframe').contentFrame().getByText('Drag me to my target');

//     const dropelement = page.locator('iframe').contentFrame().getByText('Drop here');

//    dragelement.hover();
//    page.mouse.down()

//    dropelement.hover();
//    page.mouse.up();

// });





// async function dragAndDropBy(page: Page, locator: Locator, xOffset: number, yOffset: number) {
//   await locator.scrollIntoViewIfNeeded();
//   const box = await locator.boundingBox();

//   const startX = box!.x + box!.width / 2;
//   const startY = box!.y + box!.height / 2;

//   await page.mouse.move(startX, startY);
//   await page.mouse.down();
//   await page.mouse.move(startX + xOffset, startY + yOffset, { steps: 10 });
//   await page.mouse.up();
// }

// test('drag slider by offset', async ({ page }) => {
//   await page.goto('https://omayo.blogspot.com/p/page3.html');

//   const slider = page.locator("a[role='slider']").first();

//   await dragAndDropBy(page, slider, 100, 0);



// })


// test('drag move, down,up', async ({ page }) => {
//   await page.goto('https://paint.js.org/');
//   page.mouse.move(200,300);
//   page.mouse.down();
//   page.mouse.move(200,400);
//   page.mouse.up();

// })




test.only('vertical actions', async ({ page }) => {
  await page.goto('https://omayo.blogspot.com/p/page3.html');
await page.waitForTimeout(3000);

page.mouse.wheel(0,1200);
await page.waitForTimeout(3000);
page.mouse.wheel(0,-500)

  await page.waitForTimeout(5000); // only so you can watch the result
});



test('horizontal actions', async ({ page }) => {
  await page.goto('https://omayo.blogspot.com/p/page3.html');
  await page.waitForTimeout(3000);


page.mouse.wheel(1200,0);
await page.waitForTimeout(3000);
page.mouse.wheel(-400,0);
await page.waitForTimeout(5000);
})




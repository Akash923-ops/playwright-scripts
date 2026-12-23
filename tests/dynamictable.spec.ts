
import { test, expect, Locator } from "@playwright/test";
test("dynamic table finding", async ({ page }) => {

    await page.goto("https://practice.expandtesting.com/dynamic-table");

    const table: Locator = page.locator(".table tbody");

    await expect(table).toBeVisible();

    // From Chrome process, get the load of CPU process

    // Find each row from the table
    const raw: Locator[] = await table.locator("tr").all();

    console.log(raw.length);

    expect(raw).toHaveLength(4);

    let price = "";

    for (let c of raw) {

        const e: string = await c.locator("td").nth(0).innerText();

        if (e === "Chrome") {

            price = await c.locator("td", {
                hasText: "%"
            }).innerText();

            console.log(e);
            console.log(price);

            break;
        }
    }

    const yellobox: string = await page.locator("#chrome-cpu").innerText();

    console.log("yellowbox:", yellobox);

    if (yellobox.includes(price)) {
        console.log("is equal");
    }
    else {
        console.log("not equal");
    }

    expect(yellobox).toContain(price);

    await page.waitForTimeout(3000);

});








test("dynamic table changes ", async ({ page }) => {
  await page.goto("https://practice.expandtesting.com/dynamic-table");

  // Find the row that contains "Chrome"
  const chromeRow = page.locator("table tbody tr", { hasText: "Chrome" });

  // Get the CPU value (the cell with a % sign) from that row
  const cpuInTable = await chromeRow.locator("td", { hasText: "%" }).innerText();

  // Get the value from the yellow box
  const cpuInYellowBox = await page.locator("#chrome-cpu").innerText();

  console.log("Table:", cpuInTable);
  console.log("Yellow box:", cpuInYellowBox);

  // Yellow box text should contain the table value
  expect(cpuInYellowBox).toContain(cpuInTable);
});



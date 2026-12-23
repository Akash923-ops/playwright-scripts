

import { test, expect, Locator } from "@playwright/test";

test.only("staticTable", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    const table: Locator = page.locator('table[name="BookTable"]');

    // 1. Find rows from the table
    const raw: Locator = table.locator("tbody tr");

    console.log(raw);

    // 2. Check row count using Locator assertion
    await expect(raw).toHaveCount(7);

    // 3. Get row count using count()
    const a: number = await raw.count();

    console.log("Total rows: " + a);

    // 4. Check count using expect()
    expect(a).toBe(7);

    // 2. find the columns in table 
    // Find columns from the table
    const column: Locator = table.locator("tr th");

    // 1. Using toHaveCount()
    await expect(column).toHaveCount(4);

    // 2. Using count()
    const b: number = await column.count();
    console.log("Total columns: " + b);

    // 3. Using toBe()
    expect(b).toBe(4);

    // Find all cells from the 3rd row
    const cell: Locator = raw.nth(2).locator("td");

    // Get all cell texts
    const a1: string[] = await cell.allInnerTexts();

    console.log("Third row cell values:", a1);     //[ 'Learn Java', 'Mukesh', 'Java', '500' ]

    expect(cell).toHaveText([ 'Learn Java', 'Mukesh', 'Java', '500' ])

    for (let cell1 of a1)
    {
        console.log(cell1);

        // read all the data from the table (excluding header)
        //all()==convert all method in string locator
        const d: Locator[] = await raw.all();
        console.log(d)

        for (let h of d.slice(1)) {

            const e: string[] = await h.locator("td").allInnerTexts();

            console.log("All TD:", e.join("\t"));
        }

        const t: string[] = [];

        for (const h of d.slice(1)) {

            const r: string[] = await h.locator("td").allInnerTexts();

            const book: string = r[0];
            const author: string = r[1];

            if (author.toLowerCase() === "mukesh") {

                console.log(`${author} \t ${book}`);

                t.push(book);

                // Calculate total price

                let totalPrice: number = 0;

                for (const h of d.slice(1)) {

                    const r: string[] = await h.locator("td").allInnerTexts();

                    const price: number = Number(r[3]);

                    totalPrice = totalPrice + price;

                }

                console.log("Total Price of Books:", totalPrice);

            }

        }

    }

   

});



// or



test("staticTable of tje", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  const table = page.locator('table[name="BookTable"]');

  // 1. Total rows (7 = 1 header + 6 data rows)
  const rows = table.locator("tr");
  await expect(rows).toHaveCount(7);

  // 2. Total columns
  const columns = table.locator("th");
  await expect(columns).toHaveCount(4);

  // 3. Read one row (3rd row = index 2)
  const thirdRow = await rows.nth(2).locator("td").allInnerTexts();
  console.log("Third row:", thirdRow);

  // 4. Read all data rows (skip header by only taking rows with td)
  const dataRows = table.locator("tr:has(td)");
  const count = await dataRows.count();

  for (let i = 0; i < count; i++) {
    const cells = await dataRows.nth(i).locator("td").allInnerTexts();
    console.log(cells.join(" | "));
  }

  // 5. Books written by Mukesh
  for (let i = 0; i < count; i++) {
    const cells = await dataRows.nth(i).locator("td").allInnerTexts();
    if (cells[1] === "Mukesh") {
      console.log("Mukesh book:", cells[0]);
    }
  }

  // 6. Total price
  let total = 0;
  for (let i = 0; i < count; i++) {
    const cells = await dataRows.nth(i).locator("td").allInnerTexts();
    total = total + Number(cells[3]);
  }
  console.log("Total price:", total);
});
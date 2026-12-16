"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const test_1 = require("@playwright/test");
(0, test_1.test)("staticTable", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    const table = page.locator('table[name="BookTable"]');
    // 1. Find rows from the table
    const raw = table.locator("tbody tr");
    console.log(raw);
    // 2. Check row count using Locator assertion
    await (0, test_1.expect)(raw).toHaveCount(7);
    // 3. Get row count using count()
    const a = await raw.count();
    console.log("Total rows: " + a);
    // 4. Check count using expect()
    (0, test_1.expect)(a).toBe(7);
    // 2. find the columns in table 
    // Find columns from the table
    const column = table.locator("tr th");
    // 1. Using toHaveCount()
    await (0, test_1.expect)(column).toHaveCount(4);
    // 2. Using count()
    const b = await column.count();
    console.log("Total columns: " + b);
    // 3. Using toBe()
    (0, test_1.expect)(b).toBe(4);
    // Find all cells from the 3rd row
    const cell = raw.nth(2).locator("td");
    // Get all cell texts
    const a1 = await cell.allInnerTexts();
    console.log("Third row cell values:", a1); //[ 'Learn Java', 'Mukesh', 'Java', '500' ]
    (0, test_1.expect)(cell).toHaveText(['Learn Java', 'Mukesh', 'Java', '500']);
    for (let cell1 of a1) {
        console.log(cell1);
        // read all the data from the table (excluding header)
        //all()==convert all method in string locator
        const d = await raw.all();
        console.log(d);
        for (let h of d.slice(1)) {
            const e = await h.locator("td").allInnerTexts();
            console.log("All TD:", e.join("\t"));
        }
        const t = [];
        for (const h of d.slice(1)) {
            const r = await h.locator("td").allInnerTexts();
            const book = r[0];
            const author = r[1];
            if (author.toLowerCase() === "mukesh") {
                console.log(`${author} \t ${book}`);
                t.push(book);
                // Calculate total price
                let totalPrice = 0;
                for (const h of d.slice(1)) {
                    const r = await h.locator("td").allInnerTexts();
                    const price = Number(r[3]);
                    totalPrice = totalPrice + price;
                }
                console.log("Total Price of Books:", totalPrice);
            }
        }
    }
});
//# sourceMappingURL=statictable.spec.js.map
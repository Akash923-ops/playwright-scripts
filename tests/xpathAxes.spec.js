"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const test_1 = require("@playwright/test");
(0, test_1.test)("xpathAxes", async ({ page }) => {
    await page.goto("https://www.w3schools.com/html/html_tables.asp");
    //self
    const a = page.locator('//td[text()="Germany"]/self::td');
    await (0, test_1.expect)(a).toHaveText("Germany");
    //console.log(a)
    // parent element using child   (get parent <tr> of 'Germany cell')
    const parent = page.locator('//td[text()="Germany"]/parent::tr');
    //await expect(parent).toContainText("Alfreds Futterkiste Maria Anders Germany");
    console.log(await parent.textContent());
    //child (get all <td> children of the second <tr> in the table)
    const child = page.locator('//table[@id="customers"]//tr[2]/child::td');
    await (0, test_1.expect)(child).toHaveCount(3);
    //ancestar   ---  get ancestor <table> of germany cell   --find grand parents
    const ancestor = page.locator('//td[text()="Germany"]/ancestor::table');
    await (0, test_1.expect)(ancestor).toHaveAttribute('id', 'customers');
    //descendant--parent and grand children(get <td> elements under the table)
    const descendant = page.locator('//table[@id="customers"]/descendant::td');
    await (0, test_1.expect)(descendant).toHaveCount(18);
    //6. following:-   axix get <td> that comes after "germany" in document order,,,, sibling and children of sibling
    const following = page.locator('/td[text()="Germany"]/following::td[1]');
    await (0, test_1.expect)(following).toHaveText("Centro comercial Moctezuma");
    // 7. following-sibling (get <td> to the right after germany)
    const following1 = page.locator('/td[text()="Germany"]/following-sibling::td');
    await (0, test_1.expect)(following1).toHaveCount(0);
    const following2 = page.locator('//td[text()="Maria Anders"]/following-sibling::td');
    await (0, test_1.expect)(following1).toHaveCount(1);
    //8.  preceding:-  get the <td> just before the 'Germany'
    const preceding = page.locator('//td[text()="Germany"]/preceding::td[1]');
    await (0, test_1.expect)(preceding).toHaveText("Maria Anders");
    //9. preceding-sibling:-  get the<td> to the left of 'Germany' 
    const preceding1 = page.locator('//td[text()="Germany"]/preceding-sibling::td');
    await (0, test_1.expect)(preceding1).toHaveCount(2);
    await (0, test_1.expect)(preceding1.nth(0)).toHaveText("Centro comercial Moctezuma");
    await (0, test_1.expect)(preceding1.nth(1)).toHaveText("Francisco Chang");
});
//td[text()="Germany"]/parent::tr
//# sourceMappingURL=xpathAxes.spec.js.map

import { test, expect, Locator } from "@playwright/test";

test("xpathAxes", async ({ page }) => {

    await page.goto("https://www.w3schools.com/html/html_tables.asp");


    //self
    const a: Locator = page.locator('//td[text()="Germany"]/self::td');

    await expect(a).toHaveText("Germany");
    //console.log(a)



    // parent element using child   (get parent <tr> of 'Germany cell')
    const parent: Locator = page.locator('//td[text()="Germany"]/parent::tr');

    //await expect(parent).toContainText("Alfreds Futterkiste Maria Anders Germany");

     console.log(await parent.textContent())

     //child (get all <td> children of the second <tr> in the table)

     const child: Locator = page.locator('//table[@id="customers"]//tr[2]/child::td');
    // page.locator("table[id="customers"]>tbody>tr:first-child")           //css
      //page.locator("table[id="customers"]>tbody>tr:nth-child(1)")        //css

await expect(child).toHaveCount(3);


//ancestar   ---  get ancestor <table> of germany cell   --find grand parents
   const ancestor: Locator = page.locator('//td[text()="Germany"]/ancestor::table');


await expect(ancestor).toHaveAttribute('id','customers');

//descendant--parent and grand children(get <td> elements under the table)

 const descendant: Locator = page.locator('//table[@id="customers"]/descendant::td');

await expect(descendant).toHaveCount(18);

//6. following:-   axix get <td> that comes after "germany" in document order,,,, sibling and children of sibling

 const following: Locator = page.locator('/td[text()="Germany"]/following::td[1]');

await expect(following).toHaveText("Centro comercial Moctezuma");

// 7. following-sibling (get <td> to the right after germany)

const following1: Locator = page.locator('/td[text()="Germany"]/following-sibling::td');
await expect( following1).toHaveCount(0);

const following2: Locator = page.locator('//td[text()="Maria Anders"]/following-sibling::td');
await expect( following1).toHaveCount(1)

//8.  preceding:-  get the <td> just before the 'Germany'

const preceding: Locator = page.locator('//td[text()="Germany"]/preceding::td[1]');
await expect( preceding).toHaveText("Maria Anders");

//9. preceding-sibling:-  get the<td> to the left of 'Germany' 

const preceding1: Locator = page.locator('//td[text()="Germany"]/preceding-sibling::td');
await expect(preceding1).toHaveCount(2)

await expect(preceding1. nth(0)). toHaveText("Centro comercial Moctezuma")
await expect(preceding1. nth(1)). toHaveText("Francisco Chang")

});



//td[text()="Germany"]/parent::tr

//import { test, expect,Page } from '@playwright/test';
/*
// Executed only once before all tests
test.beforeAll("beforeall", async () => {
    console.log("before all");
});

// Executed only once after all tests
test.afterAll("afterall", async () => {
    console.log("after all");
});

// Executed before every test
test.beforeEach("beforeeach", async () => {
    console.log("before test");
});

// Executed after every test
test.afterEach("aftereach", async () => {
    console.log("after test");
});

test("test1", async () => {
    console.log("test1");
});

test("test2", async () => {
    console.log("test2");
});

test("test3", async () => {
    console.log("test3");
});

test("test4", async () => {
    console.log("test4");
});

*/

// test script


/*
open app      --- beforeall()
login           -- beforeEach()
find products
logout          -- afterAll()
login
 add product to cars
 logout
 close the app    --afterall()

*/
import { test, expect, Page } from '@playwright/test';

let page: Page;

test.beforeAll("opening the app", async ({ browser }) => {

    page = await browser.newPage();

    await page.goto("https://demoblaze.com/");

});

test.afterAll("close the app", async () => {

    await page.close();

});

test.beforeEach("login", async () => {

    await page.locator("#login2").click();

    await page.locator("#loginusername").fill("pavanol");

    await page.locator("#loginpassword").fill("test@123");

    await page.locator('button[onclick="logIn()"]').click();

});

test.afterEach("aftereach", async () => {

    console.log("after each");

});

test.describe("group",async()=>
{

test("find the products", async () => {

    const products = page.locator("#tbodyid .card");

    const count = await products.count();

    console.log("no of product:", count);

    expect(count).toBe(9);

});


test("add to card", async () => {

    page.once("dialog", async (dialogue) => {

        expect(dialogue.message()).toContain("Product added");

        await dialogue.accept();

    });

    await page.getByText("Samsung galaxy s6", { exact: true }).click();

    await page.locator(".btn.btn-success.btn-lg").click();

})});


/*
1. if we want to run the test parallely need to change in configurarion file (fullyparallel:true) and 
in test level also we can achive by mentioning (test.describe.configure({mode:"parallel"}) )

2.if we want to run the test serial need to change in configurarion file (fullyparallel:false) and 
in test level also we can achive by mentioning (test.describe.configure({mode:"serail"}) )

3. we can increse workers in configuration (workers:3,) and through commnad --workers 3, ==3,

4. in configuration even though we mentioned fullyparallel:true and if we mentioned workers:1 it will
execute serial wise not a parallel wise

5. if we enable the multiple browsers need specify the in command promt --project browsername



*/



import { test } from "@playwright/test";

//test.describe.configure({mode:"serial"})            // print the serial wise number
//test.describe.configure({mode:"parallel"})      // print the parallel wise number


test("test1", async ({ page }) => {
    console.log("first1");
});

test("test2", async ({ page }) => {
    console.log("first2");
});

test("test3", async ({ page }) => {
    console.log("first3");
});

test("test4", async ({ page }) => {
    console.log("first4");
});

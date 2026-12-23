

/*
1. if we want to run the test parallely need to change in configurarion file (fullyparallel:true) and 
in test level also we can achive by mentioning (test.describe.configure({mode:"parallel"}) )

2.if we want to run the test serial need to change in configurarion file (fullyparallel:false) and 
in test level also we can achive by mentioning (test.describe.configure({mode:"serail"}) )

3. we can increse workers in configuration (workers:3,) and through commnad --workers 3, ==3,

4. in configuration even though we mentioned fullyparallel:true and if we mentioned workers:1 it will
execute serial wise not a parallel wise

5. if we enable the multiple browsers need specify the in command promt --project browsername

6. for serail mode one worker will enough and for parallel multiple workers can use
7.eventhough if we disable the fullyparallel and mention worker 1 or multiple workers its consider 1 worker and  its execute in serial 
8. in configure if we mention fully parallel true and mention workers multiple after we use test level serail code 
its  consider serial wise only one worker take cz its overide
9. eventhough if we not mentioned workers for fullyparallel =true its bydefault it works based on test
   how many test cases ara if its 5 test case 5 workers
10.  in configure level fullyparallel=true, if we mentioend workers =6, the test cases are only 5 then 
   it wont take 6 its take 5 only.

 11. we can control paralel execution through the browser level if we mention fullyparallel=true browser leve
      works and if we enable the both browser in which browser we browser need mention through 
 12. if we mention fullyparallel =true and mentioned workers 1 (serial mode),         
   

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

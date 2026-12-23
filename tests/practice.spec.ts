
import{test} from "@playwright/test"

test.only
('mouse hover', async({page})=>{

           page.goto("https://www.letskodeit.com/practice");
           page.locator("#mousehover").hover();

});

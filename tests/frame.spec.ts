

/*

An iframe (short for "inline frame") is an HTML element that allows you to embed another HTML document within
 current document.
 iframe are commonly used to embded external content such as vidoes, maps, or other web page without affetcing to parent documents

*/

import { test, expect } from "@playwright/test";

test("frames", async ({ page }) => {

    await page.goto("https://ui.vision/demo/webtest/frames/");


    // total number of page present in tha page
    const frame = page.frames();

    console.log(frame.length);


    // first approch page.frame()
    const iframe = page.frame({
        url: "https://ui.vision/demo/webtest/frames/frame_1"
    });

    if (iframe) {

        await iframe.locator('[name="mytext3"]').fill("hello");

    }
    else {
        console.log("null");

        await page.waitForTimeout(3000)
    }

});

test.only("inner/child", async ({ page }) => {

    await page.goto("https://ui.vision/demo/webtest/frames/");

    const iframe1 = page.frame({
        url: "https://ui.vision/demo/webtest/frames/frame_3"
    });

    if (iframe1) {

        await iframe1.locator("[name='mytext3']").fill("wellcome");

        const childFrames = iframe1.childFrames();
        console.log(childFrames.length);

        const radio = childFrames[1].getByLabel("I am a human");

        await radio.check();

        await expect(radio).toBeChecked();
     //expect(radio).toBe("I am a human");

    }
    else {

        console.log("null");
    }

    await page.waitForTimeout(3000)

});


/* eslint-disable @typescript-eslint/no-require-imports -- plain Node script, run by hand */
// Renders card.html to app/opengraph-image.jpg. Needs Playwright and Google Chrome.
const path = require("path");
const { chromium } = require(process.argv[2] || "playwright");

(async () => {
    const browser = await chromium.launch({ channel: "chrome" });
    try {
        const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
        await page.goto(`file://${path.join(__dirname, "card.html")}`, { waitUntil: "networkidle" });
        await page.evaluate(() => document.fonts.ready);
        await page.screenshot({ path: path.join(__dirname, "../../app/opengraph-image.jpg"), type: "jpeg", quality: 86 });
    } finally {
        await browser.close();
    }
})();

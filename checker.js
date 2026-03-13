const puppeteer = require("puppeteer-extra");
const StealthPlugin = require("puppeteer-extra-plugin-stealth");

puppeteer.use(StealthPlugin());

const TARGET_URL = "https://ducks.spinzo.com/?group=student-rush-sfbf";
const NO_OFFERS_TEXT = "Sorry, there are no offers at this time. Please check again later.";

(async () => {
  let browser;
  try {
    browser = await puppeteer.launch({
      headless: "new",
      args: [
        "--no-sandbox",
        "--disable-setuid-sandbox",
        "--disable-blink-features=AutomationControlled",
      ],
    });
    const page = await browser.newPage();

    await page.setViewport({ width: 1920, height: 1080 });

    await page.goto(TARGET_URL, { waitUntil: "networkidle2", timeout: 30000 });
    await new Promise((r) => setTimeout(r, 3000));

    const bodyText = await page.evaluate(() => document.body.innerText);

    if (bodyText.includes(NO_OFFERS_TEXT)) {
      console.log("No");
    } else {
      console.log("Yes");
    }
  } catch (err) {
    console.error("Error checking Spinzo:", err.message);
    process.exit(1);
  } finally {
    if (browser) await browser.close();
  }
})();

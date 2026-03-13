const puppeteer = require("puppeteer");

const TARGET_URL = "https://ducks.spinzo.com/?group=student-rush-sfbf";
const NO_OFFERS_TEXT = "Sorry, there are no offers at this time. Please check again later.";

(async () => {
  let browser;
  try {
    browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });
    const page = await browser.newPage();

    await page.setUserAgent(
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36"
    );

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

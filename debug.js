const puppeteer = require("puppeteer");

const TARGET_URL = "https://ducks.spinzo.com/?group=student-rush-sfbf";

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
    console.log("=== PAGE TEXT ===");
    console.log(bodyText);
    console.log("=== END ===");
  } catch (err) {
    console.error("Error:", err.message);
    process.exit(1);
  } finally {
    if (browser) await browser.close();
  }
})();

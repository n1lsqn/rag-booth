import {
  PuppeteerWebBaseLoader,
  type Browser,
  type Page,
} from "@langchain/community/document_loaders/web/puppeteer";

const scrapeData = [
  "https://nogiwa.booth.pm/items/6311498",
  "https://nogiwa.booth.pm/items/6922699",
  "https://nogiwa.booth.pm/items/7059382"
]

const scrapePage = async () => {
  const pageData = [];
  for await (const url of scrapeData) {
    const loader = new PuppeteerWebBaseLoader(url, {
      launchOptions: {
        headless: true,
        args: ["--no--sandbox", "--disable-setuid-sandbox"],
      },
      gotoOptions: {
        waitUntil: "domcontentloaded",
      },
      evaluate: async (page: Page, browser: Browser) => {
        const result = await page.evaluate(() => document.body.innerHTML);
        await browser.close();
        return result;
      },
    });

    const data = await loader.scrape();
    pageData.push(data);
  }
  return pageData
}

(async () => {
  const data = await scrapePage();
  console.log(data);
})();
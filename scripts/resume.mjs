import { chromium } from "playwright-core";
import { preview } from "vite";

const server = await preview({ preview: { host: "127.0.0.1" } });
let browser;
try {
  browser = await chromium.launch({ channel: "msedge" });
  for (const locale of ["pt-BR", "en-US"]) {
    const page = await browser.newPage({ locale, reducedMotion: "reduce" });
    await page.emulateMedia({ media: "print" });
    await page.goto(server.resolvedUrls.local[0]);
    await page.waitForSelector("main h1");
    await page.evaluate(() => document.fonts.ready);
    const link = await page.locator("a[download]").getAttribute("href");
    if (link !== `/Guilherme-Tischer-${locale.slice(0, 2)}.pdf`) {
      throw new Error(`Unexpected résumé link for ${locale}`);
    }
    await page.pdf({ path: "public" + link, format: "A4" });
    await page.close();
  }
} finally {
  await browser?.close();
  server.httpServer.close();
}

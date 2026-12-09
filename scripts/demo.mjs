// Opens a visible browser and plays through the site: loader, the cake
// scroll, every section, then back to the top. Close the window to exit.
//   node scripts/demo.mjs [url]
import { chromium } from "playwright";

const URL = process.argv[2] ?? "http://localhost:3100/";
// Protected Vercel previews: run under `vc env run -- node scripts/demo.mjs <url>`
// and the CLI's short-lived token rides along as a header. It's set on the
// context, not via page.route: routing pushes every request through this
// script and throttled the 80 frame downloads to a crawl. The site loads
// nothing cross-origin, so the header only ever reaches the deployment.
const token = process.env.VERCEL_OIDC_TOKEN;
const browser = await chromium.launch({ headless: false, args: ["--start-maximized"] });
const page = await (
  await browser.newContext({
    viewport: null,
    extraHTTPHeaders: token ? { "x-vercel-trusted-oidc-idp-token": token } : undefined,
  })
).newPage();
browser.on("disconnected", () => process.exit(0));

const wheel = async (px, notches, gap) => {
  for (let i = 0; i < notches; i++) {
    await page.mouse.wheel(0, px);
    await page.waitForTimeout(gap);
  }
};

await page.goto(URL);
// Let the loader play and lift.
await page.waitForFunction(() => !document.querySelector('[role="status"]'), null, { timeout: 30000 });
await page.waitForTimeout(1500);

const { width, height } = await page.evaluate(() => ({ width: innerWidth, height: innerHeight }));
await page.mouse.move(width / 2, height / 2);
// Wiggle the pointer so the cake's tilt shows.
for (const [x, y] of [[0.3, 0.4], [0.7, 0.6], [0.5, 0.5]]) {
  await page.mouse.move(width * x, height * y, { steps: 25 });
  await page.waitForTimeout(400);
}

// Slowly through the cake sequence...
await wheel(100, Math.ceil((height * 3.3) / 100), 140);
await page.waitForTimeout(1200);
// ...then into the menu, clicking through each category.
await wheel(100, 6, 140);
await page.waitForTimeout(800);
for (const tab of await page.getByRole("tab").all()) {
  await tab.click();
  await page.waitForTimeout(1800);
}
await page.getByRole("tab").first().click();
await page.waitForTimeout(800);
// ...then the rest of the page at a reading pace.
while (await page.evaluate(() => innerHeight + scrollY < document.documentElement.scrollHeight - 4)) {
  await wheel(100, 4, 120);
  await page.waitForTimeout(500);
}
await page.waitForTimeout(2000);
// Glide back to the top via the logo link, back through the cake in reverse.
await page.evaluate(() => document.querySelector('header a[href="#top"]').click());
await page.waitForTimeout(3000);
console.log("Done. Browser left open; close it when you're finished.");

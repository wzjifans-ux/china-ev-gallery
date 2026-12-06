import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const nodeModules = process.env.CODEX_NODE_MODULES;

if (!nodeModules) {
  throw new Error("CODEX_NODE_MODULES is required");
}

const { chromium } = await import(
  pathToFileURL(path.join(nodeModules, "playwright", "index.mjs")).href
);

const browser = await chromium.launch({ channel: "msedge", headless: true });
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  deviceScaleFactor: 1
});
const page = await context.newPage();
const consoleErrors = [];
const failedRequests = [];

page.on("console", (message) => {
  if (message.type() === "error") {
    consoleErrors.push(message.text());
  }
});
page.on("requestfailed", (request) => {
  failedRequests.push(`${request.url()} :: ${request.failure()?.errorText}`);
});

const pageUrl = process.env.TARGET_URL || pathToFileURL(path.join(root, "index.html")).href;
await page.goto(pageUrl, { waitUntil: "load" });
await page.waitForSelector(".model-card");

const initialCards = await page.locator(".model-card").count();
if (initialCards !== 28) {
  throw new Error(`Expected 28 cards, found ${initialCards}`);
}

await page.evaluate(() => {
  document.querySelectorAll("img[loading='lazy']").forEach((image) => {
    image.loading = "eager";
  });
});
await page.waitForTimeout(700);

const pageHeight = await page.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < pageHeight; y += 700) {
  await page.evaluate((top) => window.scrollTo(0, top), y);
  await page.waitForTimeout(35);
}
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(250);

const unloadedImages = await page.evaluate(() =>
  [...document.images]
    .filter((image) => image.complete && image.naturalWidth === 0)
    .map((image) => image.src)
);

await page.locator("#gallery-search").fill("YU7");
await page.waitForTimeout(120);
const searchCards = await page.locator(".model-card").count();
if (searchCards !== 1) {
  throw new Error(`Search should return 1 card, found ${searchCards}`);
}

await page.locator("#resetFilters").evaluate((button) => button.click());
await page.locator(".filter-button[data-brand='zeekr']").click();
await page.waitForTimeout(120);
const brandCards = await page.locator(".model-card").count();
if (brandCards !== 4) {
  throw new Error(`Zeekr filter should return 4 cards, found ${brandCards}`);
}

await page.locator(".filter-button[data-brand='all']").click();
const firstCard = page.locator(".model-card").first();
await firstCard.hover();
await page.waitForTimeout(260);
const hoverPanelOpacity = await firstCard.locator(".model-hover-panel").evaluate(
  (panel) => Number(getComputedStyle(panel).opacity)
);
if (hoverPanelOpacity < 0.95) {
  throw new Error(`Hover panel should be visible, opacity was ${hoverPanelOpacity}`);
}

await page.evaluate(() => {
  document.querySelectorAll(".model-card").forEach((card) => {
    card.classList.add("is-visible");
  });
});
await page.waitForTimeout(700);
await page.screenshot({
  path: path.join(root, "preview-desktop.png"),
  fullPage: true
});

const mobileContext = await browser.newContext({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
  deviceScaleFactor: 1
});
const mobilePage = await mobileContext.newPage();
await mobilePage.goto(pageUrl, { waitUntil: "load" });
await mobilePage.waitForSelector(".model-card");
await mobilePage.evaluate(() => {
  document.body.classList.remove("motion-ready");
  document.querySelectorAll("img[loading='lazy']").forEach((image) => {
    image.loading = "eager";
  });
});
await mobilePage.waitForTimeout(500);
await mobilePage.screenshot({
  path: path.join(root, "preview-mobile.png"),
  fullPage: true
});
await mobileContext.close();

if (consoleErrors.length) {
  throw new Error(`Console errors:\n${consoleErrors.join("\n")}`);
}
if (failedRequests.length) {
  throw new Error(`Failed requests:\n${failedRequests.join("\n")}`);
}
if (unloadedImages.length) {
  throw new Error(`Unloaded images:\n${unloadedImages.join("\n")}`);
}

console.log(
  JSON.stringify(
    {
      cards: initialCards,
      searchCards,
      brandCards,
      hoverPanelOpacity,
      imagesLoaded: true,
      consoleErrors: consoleErrors.length,
      failedRequests: failedRequests.length,
      screenshots: ["preview-desktop.png", "preview-mobile.png"]
    },
    null,
    2
  )
);

await browser.close();

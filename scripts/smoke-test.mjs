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
if (initialCards !== 63) {
  throw new Error(`Expected 63 cards, found ${initialCards}`);
}

await page.evaluate(() => {
  document.querySelectorAll("img[loading='lazy']").forEach((image) => {
    image.loading = "eager";
  });
});
await page.waitForFunction(
  () => [...document.querySelectorAll(".model-card img")].every((image) => image.complete && image.naturalWidth > 0),
  null,
  { timeout: 20000 }
);
await page.waitForTimeout(700);

const pageHeight = await page.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < pageHeight; y += 700) {
  await page.evaluate((top) => window.scrollTo(0, top), y);
  await page.waitForTimeout(60);
}
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(250);

const unloadedImages = await page.evaluate(() =>
  [...document.images]
    .filter((image) => image.getClientRects().length > 0)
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
if (brandCards !== 11) {
  throw new Error(`Zeekr filter should return 11 cards, found ${brandCards}`);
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

await page.locator("#model-tesla-model-3").click();
await page.waitForSelector("#modelDetail:not([hidden])");
const variantRows = await page.locator(".variant-table tbody tr").count();
if (variantRows !== 4) {
  throw new Error(`Tesla Model 3 should have 4 variant rows, found ${variantRows}`);
}
await page.screenshot({
  path: path.join(root, "preview-detail.png"),
  fullPage: true
});

let postLoadRequests = 0;
page.on("request", () => {
  postLoadRequests += 1;
});
await page.locator(".variant-table .variant-enquire").first().click();
await page.waitForSelector("#inquiryDialog[open]");
await page.locator("#customerName").fill("测试客户");
await page.locator("#customerPhone").fill("123");
await page.locator(".inquiry-submit").click();
const phoneError = await page.locator("#phoneError").textContent();
if (!phoneError?.includes("有效")) {
  throw new Error("Invalid phone number did not produce an error");
}
await page.locator("#customerPhone").fill("13800138000");
await page.screenshot({
  path: path.join(root, "preview-inquiry.png"),
  fullPage: false
});
const successState = page.waitForSelector("#successDialog[open]");
await page.locator(".inquiry-submit").click();
await successState;
if (await page.locator("#inquiryDialog").evaluate((dialog) => dialog.open)) {
  throw new Error("Inquiry form should close before the success dialog appears");
}
const successText = (await page.locator("#successTitle").textContent())?.trim();
if (successText !== "提交成功") {
  throw new Error(`Unexpected success message: ${successText}`);
}
const successStyle = await page.locator("#successTitle").evaluate((element) => {
  const style = getComputedStyle(element);
  return {
    fontSize: Number.parseFloat(style.fontSize),
    color: style.color,
    fontWeight: Number.parseInt(style.fontWeight, 10)
  };
});
if (successStyle.fontSize < 15 || successStyle.fontWeight < 600) {
  throw new Error(`Success message is not prominent enough: ${JSON.stringify(successStyle)}`);
}
if (await page.locator(".demo-notice").count()) {
  throw new Error("Demo notice should not be displayed");
}
await page.screenshot({
  path: path.join(root, "preview-inquiry-success.png"),
  fullPage: false
});
const formNetworkRequests = postLoadRequests;
if (formNetworkRequests !== 0) {
  throw new Error(`Lead form should not make network requests, found ${formNetworkRequests}`);
}
const closeWaitStarted = Date.now();
await page.waitForFunction(() => document.getElementById("successDialog")?.open === false);
const successVisibleFor = Date.now() - closeWaitStarted;
if (successVisibleFor < 650 || successVisibleFor > 1800) {
  throw new Error(`Unexpected success auto-close duration: ${successVisibleFor}ms`);
}
await page.locator("#detailBack").click();
await page.waitForFunction(() => document.getElementById("modelDetail")?.hidden === true);

await page.evaluate(() => {
  document.querySelectorAll(".model-card").forEach((card) => card.classList.add("is-visible"));
  document.querySelectorAll(".model-card img").forEach((image) => { image.loading = "eager"; });
});
await page.waitForFunction(
  () => [...document.querySelectorAll(".model-card img")].every((image) => image.complete && image.naturalWidth > 0),
  null,
  { timeout: 20000 }
);
const brokenCardImages = await page.locator(".model-card").evaluateAll((cards) =>
  cards
    .map((card) => {
      const image = card.querySelector("img");
      return {
        id: card.id,
        loaded: Boolean(image?.complete && image?.naturalWidth > 0),
        fallback: Boolean(card.querySelector(".model-image.is-fallback"))
      };
    })
    .filter((item) => !item.loaded || item.fallback)
);
if (brokenCardImages.length) {
  throw new Error(`Broken card images:\n${JSON.stringify(brokenCardImages, null, 2)}`);
}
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
await mobilePage.waitForFunction(
  () => [...document.querySelectorAll(".model-card img")].every((image) => image.complete && image.naturalWidth > 0),
  null,
  { timeout: 20000 }
);
await mobilePage.waitForTimeout(500);
await mobilePage.locator("#model-tesla-model-3").click();
await mobilePage.waitForSelector("#modelDetail:not([hidden])");
const mobileVariantCards = await mobilePage.locator(".variant-card").count();
if (mobileVariantCards !== 4) {
  throw new Error(`Tesla Model 3 should have 4 mobile variant cards, found ${mobileVariantCards}`);
}
await mobilePage.screenshot({
  path: path.join(root, "preview-mobile-detail.png"),
  fullPage: true
});
await mobilePage.locator("#detailBack").click();
await mobilePage.waitForFunction(() => document.getElementById("modelDetail")?.hidden === true);
await mobilePage.evaluate(() => {
  document.body.classList.remove("motion-ready");
});
await mobilePage.waitForTimeout(200);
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
      variantRows,
      mobileVariantCards,
      formNetworkRequests,
      imagesLoaded: true,
      consoleErrors: consoleErrors.length,
      failedRequests: failedRequests.length,
      screenshots: ["preview-desktop.png", "preview-detail.png", "preview-inquiry.png", "preview-inquiry-success.png", "preview-mobile.png", "preview-mobile-detail.png"]
    },
    null,
    2
  )
);

await browser.close();

import path from "node:path";
import { pathToFileURL } from "node:url";

const nodeModules = process.env.CODEX_NODE_MODULES;
const url = process.argv[2];
const compact = process.argv.includes("--images");
const screenshot = process.argv.includes("--screenshot");

if (!nodeModules || !url) {
  throw new Error("Usage: probe-official.mjs <url> with CODEX_NODE_MODULES set");
}

const { chromium } = await import(
  pathToFileURL(path.join(nodeModules, "playwright", "index.mjs")).href
);

const browser = await chromium.launch({ channel: "msedge", headless: true });
const page = await browser.newPage({
  viewport: { width: 1440, height: 1000 },
  userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/125 Safari/537.36"
});

await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
await page.waitForTimeout(4500);

const data = await page.evaluate(() => {
  const absolute = (value) => {
    try {
      return new URL(value, location.href).href;
    } catch {
      return "";
    }
  };
  const anchors = [...document.querySelectorAll("a[href]")]
    .map((anchor) => ({
      text: anchor.textContent?.trim().replace(/\s+/g, " ").slice(0, 80) || "",
      href: absolute(anchor.getAttribute("href"))
    }))
    .filter((entry) => entry.text || entry.href);
  const images = [...document.images]
    .map((image) => ({
      alt: image.alt || "",
      src: absolute(image.currentSrc || image.src),
      width: image.naturalWidth,
      height: image.naturalHeight,
      link: absolute(image.closest("a")?.getAttribute("href") || ""),
      nearby: image.closest("section, article, li, div")?.innerText
        ?.trim()
        .replace(/\s+/g, " ")
        .slice(0, 120) || ""
    }))
    .filter((entry) => entry.src && entry.width >= 300);
  const backgrounds = [...document.querySelectorAll("*")]
    .map((element) => {
      const style = getComputedStyle(element);
      const match = style.backgroundImage.match(/url\(["']?([^"')]+)["']?\)/);
      return match ? absolute(match[1]) : "";
    })
    .filter(Boolean);
  const videos = [...document.querySelectorAll("video")]
    .map((video) => ({
      poster: absolute(video.poster || ""),
      src: absolute(video.currentSrc || video.src || "")
    }))
    .filter((entry) => entry.poster || entry.src);

  return {
    title: document.title,
    anchors,
    images,
    backgrounds: [...new Set(backgrounds)],
    videos,
    bodyText: document.body.innerText.slice(0, 2500)
  };
});

if (screenshot) {
  const output = path.join(process.cwd(), "probe-official.png");
  await page.screenshot({ path: output, fullPage: false });
  console.error(`Screenshot: ${output}`);
}

console.log(
  JSON.stringify(
    compact
      ? {
          title: data.title,
          images: data.images,
          backgrounds: data.backgrounds,
          videos: data.videos
        }
      : data,
    null,
    2
  )
);
await browser.close();

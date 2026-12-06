import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const imageDir = path.join(root, "assets", "models");
const sourcePath = path.join(imageDir, "sources.json");
const nodeModules = process.env.CODEX_NODE_MODULES;

if (!nodeModules) {
  throw new Error("CODEX_NODE_MODULES is required");
}

const { chromium } = await import(
  pathToFileURL(path.join(nodeModules, "playwright", "index.mjs")).href
);
const sharp = (await import(
  pathToFileURL(path.join(nodeModules, "sharp", "dist", "index.mjs")).href
)).default;

const officialPages = {
  "tesla-model-3": "https://www.tesla.cn/model3",
  "tesla-model-y": "https://www.tesla.cn/modely",
  "tesla-model-s": "https://www.tesla.cn/models",
  "tesla-model-x": "https://www.tesla.cn/modelx",
  "lixiang-l6": "https://www.lixiang.com/l6",
  "lixiang-l8": "https://www.lixiang.com/l8",
  "lixiang-l9": "https://www.lixiang.com/l9",
  "zeekr-001": "https://www.zeekrlife.com/",
  "zeekr-007": "https://www.zeekrlife.com/",
  "zeekr-7x": "https://www.zeekrlife.com/",
  "zeekr-mix": "https://www.zeekrlife.com/",
  "xpeng-mona-m03": "https://www.xiaopeng.com/m03.html",
  "xpeng-p7-plus": "https://www.xiaopeng.com/p7_plus_2026.html",
  "xpeng-g6": "https://www.xiaopeng.com/g6_2026.html",
  "xpeng-x9": "https://www.xiaopeng.com/x9_2026.html",
  "leapmotor-b10": "https://cn.leapmotor.com/B10.html",
  "leapmotor-c10": "https://cn.leapmotor.com/C10.html",
  "leapmotor-c11": "https://cn.leapmotor.com/C11.html",
  "leapmotor-c16": "https://cn.leapmotor.com/C16.html",
  "aito-m5": "https://aito.auto/",
  "aito-m7": "https://aito.auto/",
  "aito-m8": "https://aito.auto/",
  "aito-m9": "https://aito.auto/",
  "avatr-06": "https://www.avatr.com/06",
  "avatr-07": "https://www.avatr.com/07",
  "avatr-11": "https://www.avatr.com/11",
  "avatr-12": "https://www.avatr.com/12",
  "xiaomi-su7": "https://www.xiaomiev.com/su7",
  "xiaomi-su7-ultra": "https://www.xiaomiev.com/ultra",
  "xiaomi-yu7": "https://www.xiaomiev.com/yu7"
};

const directImages = {
  "tesla-model-3": {
    imageUrl: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto,w_1600,c_scale/dpr_1.0/Mega-Menu-Vehicles-Model-3-APAC-LHD.jpg"
  },
  "tesla-model-y": {
    imageUrl: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto,w_1600,c_scale/dpr_1.0/Mega-Menu-Vehicles-Model-Y-CN.png"
  },
  "tesla-model-s": {
    imageUrl: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto,w_1600,c_scale/dpr_1.0/Mega-Menu-Vehicles-Model-S.jpg"
  },
  "tesla-model-x": {
    imageUrl: "https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto,w_1600,c_scale/dpr_1.0/Mega-Menu-Vehicles-Model-X.jpg"
  },
  "zeekr-001": {
    imageUrl: "https://zeekrlife-oss.zeekrlife.com/frontend/atom/atom_json/JSON-1732771792090/%C3%A5%C2%85%C2%A8%C3%A7%C2%B3%C2%BB%C3%A8%C2%BD%C2%A6%C3%A5%C2%9E%C2%8B-001-e78e316d491946b9ce0c89f9066e1a49.jpg?x-oss-process=image/format,webp"
  },
  "zeekr-007": {
    imageUrl: "https://zeekrlife-oss.zeekrlife.com/frontend/atom/atom_json/JSON-1732771792090/%C3%A5%C2%85%C2%A8%C3%A7%C2%B3%C2%BB%C3%A8%C2%BD%C2%A6%C3%A5%C2%9E%C2%8B-%C3%A7%C2%84%C2%95%C3%A6%C2%96%C2%B0007-21677c5dd28a694a40a60c7bc597c80c.png?x-oss-process=image/format,webp"
  },
  "zeekr-7x": {
    imageUrl: "https://zeekrlife-oss.zeekrlife.com/frontend/atom/atom_json/JSON-1732771792090/7X-6d4286f836fb3e98debe6d47d33af32e.jpg?x-oss-process=image/format,webp"
  },
  "zeekr-mix": {
    imageUrl: "https://zeekrlife-oss.zeekrlife.com/frontend/atom/atom_json/JSON-1732771792090/MIX-6a5b54c0f07cb82eb15b14156e1e3f55.png?x-oss-process=image/format,webp"
  },
  "aito-m5": {
    imageUrl: "https://aito.auto/dam/content/dam/aito/cn/homepage/main/img/250319/m5-new-pc.jpg"
  },
  "aito-m7": {
    imageUrl: "https://aito.auto/dam/content/dam/aito/cn/homepage/main/img/250918/m7-new-pc.jpg"
  },
  "aito-m8": {
    imageUrl: "https://aito.auto/dam/content/dam/aito/cn/homepage/main/img/261127/m8-new-pc.webp"
  },
  "aito-m9": {
    imageUrl: "https://aito.auto/dam/content/dam/aito/cn/homepage/main/img/260527/m9-pc.webp"
  },
  "lixiang-l6": {
    imageUrl: "https://p.ampmake.com/lilibrary/170598206293775/84d13a31-9275-4c6e-bdb7-53f094b6f992.jpg"
  },
  "leapmotor-c10": {
    imageUrl: "https://lp-website-oss-static.leapmotor.com/Leapmotor-Chinese-web/C10-NEW/PC/screen1.jpg"
  },
  "leapmotor-c11": {
    imageUrl: "https://lp-website-oss-static.leapmotor.com/Leapmotor-Chinese-web/C11-NEW/PC/screen1.jpg"
  },
  "leapmotor-c16": {
    imageUrl: "https://lp-website-oss-static.leapmotor.com/Leapmotor-Chinese-web/C16-New/PC/screen1.jpg"
  },
  "xiaomi-su7-ultra": {
    imageUrl: "https://s1.xiaomiev.com/activity-outer-assets/0328/images/su7_ultra_20250227/pc/1.jpg"
  }
};

function usableImage(image) {
  const ratio = image.width / image.height;
  return (
    image.src.startsWith("http") &&
    image.width >= 800 &&
    ratio >= 1.3 &&
    ratio <= 3.3 &&
    !/(logo|qrcode|wechat|footer|icon|favicon)/i.test(`${image.src} ${image.alt}`)
  );
}

async function collectPageImages(page, pageUrl) {
  await page.goto(pageUrl, { waitUntil: "domcontentloaded", timeout: 45000 });
  await page.waitForTimeout(2800);

  for (let step = 1; step <= 6; step += 1) {
    await page.evaluate((progress) => {
      window.scrollTo(0, (document.documentElement.scrollHeight - innerHeight) * progress);
    }, step / 6);
    await page.waitForTimeout(450);
  }

  const images = await page.evaluate(() => {
    const absolute = (value) => {
      try {
        return new URL(value, location.href).href;
      } catch {
        return "";
      }
    };
    const collected = [...document.images].map((image) => ({
      src: absolute(image.currentSrc || image.src),
      alt: image.alt || "",
      width: image.naturalWidth,
      height: image.naturalHeight
    }));
    document.querySelectorAll("*").forEach((element) => {
      const match = getComputedStyle(element).backgroundImage.match(/url\(["']?([^"')]+)["']?\)/);
      if (match) {
        collected.push({
          src: absolute(match[1]),
          alt: "",
          width: 1200,
          height: 675
        });
      }
    });
    return collected;
  });

  return images
    .filter(usableImage)
    .sort((a, b) => (b.width * b.height) - (a.width * a.height));
}

async function downloadImage(url, referer) {
  const response = await fetch(url, {
    headers: {
      "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/125 Safari/537.36",
      referer
    }
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return Buffer.from(await response.arrayBuffer());
}

async function saveAsWebp(id, buffer) {
  await sharp(buffer)
    .rotate()
    .resize(1200, 675, { fit: "cover", position: "centre" })
    .modulate({ brightness: 0.98, saturation: 0.97 })
    .webp({ quality: 84, effort: 5 })
    .toFile(path.join(imageDir, `${id}.webp`));
}

await fs.mkdir(imageDir, { recursive: true });
let sources = {};
try {
  sources = JSON.parse(await fs.readFile(sourcePath, "utf8"));
} catch {
  sources = {};
}

const requestedIds = new Set(process.argv.slice(2));
const selectedIds = Object.keys(officialPages).filter(
  (id) => requestedIds.size === 0 || requestedIds.has(id)
);

const browser = await chromium.launch({ channel: "msedge", headless: true });
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/125 Safari/537.36"
});
const page = await context.newPage();
let updated = 0;

for (const id of selectedIds) {
  process.stdout.write(`${id} ... `);
  const pageUrl = officialPages[id];
  try {
    let imageUrl = directImages[id]?.imageUrl;
    if (!imageUrl) {
      const candidates = await collectPageImages(page, pageUrl);
      imageUrl = candidates[0]?.src;
    }
    if (!imageUrl) {
      throw new Error("No suitable official image found");
    }

    const buffer = await downloadImage(imageUrl, pageUrl);
    await saveAsWebp(id, buffer);
    sources[id] = {
      ...sources[id],
      sourceType: "official",
      pageUrl,
      imageUrl,
      pageTitle: "品牌官方网站"
    };
    updated += 1;
    console.log("official");
  } catch (error) {
    console.log(`FAILED: ${error.message}`);
  }
}

await page.close();
await context.close();
await browser.close();
await fs.writeFile(sourcePath, `${JSON.stringify(sources, null, 2)}\n`, "utf8");

console.log(`Updated ${updated}/${selectedIds.length} images from official sources.`);

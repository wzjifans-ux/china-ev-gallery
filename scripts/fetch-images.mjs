import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const imageDir = path.join(root, "assets", "models");
const nodeModules = process.env.CODEX_NODE_MODULES;

if (!nodeModules) {
  throw new Error("CODEX_NODE_MODULES is required");
}

const sharp = (await import(pathToFileURL(path.join(nodeModules, "sharp", "dist", "index.mjs")).href)).default;

const models = [
  ["tesla-model-3", "特斯拉 Model 3 汽车 外观"],
  ["tesla-model-y", "特斯拉 Model Y 汽车 外观"],
  ["tesla-model-s", "特斯拉 Model S 汽车 外观"],
  ["tesla-model-x", "特斯拉 Model X 汽车 外观"],
  ["lixiang-l6", "理想 L6 汽车 外观"],
  ["lixiang-l7", "理想 L7 汽车 外观"],
  ["lixiang-l8", "理想 L8 汽车 外观"],
  ["lixiang-l9", "理想 L9 汽车 外观"],
  ["zeekr-001", "极氪 001 汽车 外观"],
  ["zeekr-007", "极氪 007 汽车 外观"],
  ["zeekr-7x", "极氪 7X 汽车 外观"],
  ["zeekr-mix", "极氪 MIX 汽车 外观"],
  ["xpeng-mona-m03", "小鹏 MONA M03 汽车 外观"],
  ["xpeng-p7-plus", "小鹏 P7+ 汽车 外观"],
  ["xpeng-g6", "小鹏 G6 汽车 外观"],
  ["xpeng-x9", "小鹏 X9 汽车 外观"],
  ["leapmotor-b10", "零跑 B10 汽车 外观"],
  ["leapmotor-c10", "零跑 C10 汽车 外观"],
  ["leapmotor-c11", "零跑 C11 汽车 外观"],
  ["leapmotor-c16", "零跑 C16 汽车 外观"],
  ["aito-m5", "问界 M5 汽车 外观"],
  ["aito-m7", "问界 M7 汽车 外观"],
  ["aito-m8", "问界 M8 汽车 外观"],
  ["aito-m9", "问界 M9 汽车 外观"],
  ["avatr-06", "阿维塔 06 汽车 外观"],
  ["avatr-07", "阿维塔 07 汽车 外观"],
  ["avatr-11", "阿维塔 11 汽车 外观"],
  ["avatr-12", "阿维塔 12 汽车 外观"],
  ["xiaomi-su7", "小米 SU7 汽车 外观"],
  ["xiaomi-su7-ultra", "小米 SU7 Ultra 汽车 外观"],
  ["xiaomi-yu7", "小米 YU7 汽车 外观"]
];

const officialHosts = {
  tesla: ["tesla.cn"],
  lixiang: ["lixiang.com"],
  zeekr: ["zeekrlife.com", "zeekr.com"],
  xpeng: ["xiaopeng.com"],
  leapmotor: ["leapmotor.com"],
  aito: ["aito.auto"],
  avatr: ["avatr.com"],
  xiaomi: ["xiaomiev.com", "mi.com"]
};

const imageOverrides = {
  "aito-m5": { query: "问界 M5 2025 整车 外观 官方", offset: 1 },
  "xiaomi-su7": { query: "小米 SU7 整车 外景 官方", offset: 1 },
  "xpeng-mona-m03": { query: "小鹏 MONA M03 整车 外景 官方", offset: 2 },
  "zeekr-007": { query: "极氪 007 整车 外景 官方", offset: 1 }
};

function brandFromId(id) {
  return id.split("-")[0];
}

function parseBaiduJson(raw) {
  const normalized = raw
    .replace(/[\u0000-\u001f]/g, " ")
    .replace(/\\(?!["\\/bfnrtu])/g, "\\\\");
  return JSON.parse(normalized);
}

function isOfficial(host, brand) {
  const hosts = officialHosts[brand] || [];
  return hosts.some((official) => String(host || "").toLowerCase().endsWith(official));
}

function chooseCandidate(items, brand) {
  const landscape = items.filter((item) => {
    const width = Number(item.width);
    const height = Number(item.height);
    return item.thumbURL && width >= 640 && width / height >= 1.35 && width / height <= 2.4;
  });
  const official = landscape.filter((item) => isOfficial(item.fromURLHost, brand));
  const pool = official.length ? official : landscape;
  return pool
    .sort((a, b) => {
      const score = Number(b.clarityScore || 0) - Number(a.clarityScore || 0);
      return score || Number(b.width) - Number(a.width);
    })
    .slice(0, 8);
}

async function fetchSearch(query) {
  const url = new URL("https://image.baidu.com/search/acjson");
  url.search = new URLSearchParams({
    tn: "resultjson_com",
    ipn: "rj",
    word: query,
    pn: "0",
    rn: "30"
  });
  const response = await fetch(url, {
    headers: {
      "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/125 Safari/537.36",
      referer: "https://image.baidu.com/"
    }
  });
  if (!response.ok) {
    throw new Error(`Image search failed: ${response.status}`);
  }
  return parseBaiduJson(await response.text());
}

async function downloadCandidate(candidate) {
  const candidateUrl = candidate.replaceUrl?.[0]?.ObjURL || candidate.middleURL || candidate.thumbURL;
  const urls = [candidateUrl, candidate.middleURL, candidate.thumbURL].filter(Boolean);
  let lastError;

  for (const url of [...new Set(urls)]) {
    try {
      const response = await fetch(url, {
        headers: {
          "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/125 Safari/537.36",
          referer: candidate.fromURL || "https://image.baidu.com/"
        }
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return {
        buffer: Buffer.from(await response.arrayBuffer()),
        finalUrl: url
      };
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError || new Error("No image URL available");
}

await fs.mkdir(imageDir, { recursive: true });
const sourcePath = path.join(imageDir, "sources.json");
let sources = {};
try {
  sources = JSON.parse(await fs.readFile(sourcePath, "utf8"));
} catch {
  sources = {};
}

const requestedIds = new Set(process.argv.slice(2));
const selectedModels = requestedIds.size
  ? models.filter(([id]) => requestedIds.has(id))
  : models;

for (const [id, defaultQuery] of selectedModels) {
  const override = imageOverrides[id];
  const query = override?.query || defaultQuery;
  process.stdout.write(`${id} ... `);
  try {
    const data = await fetchSearch(query);
    const candidates = chooseCandidate(data.data || [], brandFromId(id));
    let selected = null;
    let downloaded = null;
    let lastError = null;

    const orderedCandidates = override
      ? [...candidates.slice(override.offset), ...candidates.slice(0, override.offset)]
      : candidates;

    for (const candidate of orderedCandidates) {
      try {
        downloaded = await downloadCandidate(candidate);
        const metadata = await sharp(downloaded.buffer).metadata();
        const ratio = metadata.width / metadata.height;
        if (!metadata.width || metadata.width < 600 || ratio < 1.25) {
          throw new Error("Downloaded image is not a usable landscape photo");
        }
        selected = candidate;
        break;
      } catch (error) {
        lastError = error;
      }
    }

    if (!selected || !downloaded) {
      throw lastError || new Error("No suitable candidate");
    }

    const outputPath = path.join(imageDir, `${id}.webp`);
    await sharp(downloaded.buffer)
      .rotate()
      .resize(1200, 675, { fit: "cover", position: "centre" })
      .modulate({ brightness: 0.97, saturation: 0.96 })
      .webp({ quality: 82, effort: 5 })
      .toFile(outputPath);

    sources[id] = {
      query,
      title: selected.fromPageTitle || "",
      imageUrl: downloaded.finalUrl,
      pageUrl: selected.fromURLHost || selected.fromURL || "",
      pageTitle: selected.fromPageTitle || "",
      width: Number(selected.width),
      height: Number(selected.height)
    };

    console.log("ok");
  } catch (error) {
    console.log(`FAILED: ${error.message}`);
  }

  await new Promise((resolve) => setTimeout(resolve, 250));
}

await fs.writeFile(
  sourcePath,
  `${JSON.stringify(sources, null, 2)}\n`,
  "utf8"
);

console.log(`Saved ${Object.keys(sources).length}/${models.length} model images.`);

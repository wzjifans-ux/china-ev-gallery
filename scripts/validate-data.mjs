import fs from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataSource = await fs.readFile(path.join(root, "data", "models.js"), "utf8");
const context = { window: {} };
vm.createContext(context);
vm.runInContext(dataSource, context);

const brands = context.window.EV_BRANDS;
const models = context.window.EV_MODELS;
const brandIds = new Set(brands.map((brand) => brand.id));
const modelIds = new Set();
const required = [
  "id",
  "brandId",
  "name",
  "bodyType",
  "energy",
  "seats",
  "highlight",
  "image",
  "imageAlt",
  "sourceUrl",
  "variants"
];
const variantRequired = [
  "id",
  "name",
  "price",
  "range",
  "power",
  "battery",
  "drive",
  "seats",
  "acceleration"
];
const errors = [];
const variantIds = new Set();
let variantCount = 0;

for (const model of models) {
  for (const field of required) {
    if (!model[field]) {
      errors.push(`${model.id || "(missing id)"}: missing ${field}`);
    }
  }
  if (!brandIds.has(model.brandId)) {
    errors.push(`${model.id}: unknown brand ${model.brandId}`);
  }
  if (modelIds.has(model.id)) {
    errors.push(`${model.id}: duplicate id`);
  }
  modelIds.add(model.id);
  if (!model.sourceUrl.startsWith("https://")) {
    errors.push(`${model.id}: source must use HTTPS`);
  }
  try {
    await fs.access(path.join(root, model.image));
  } catch {
    errors.push(`${model.id}: missing image ${model.image}`);
  }
  if (!Array.isArray(model.variants) || model.variants.length === 0) {
    errors.push(`${model.id}: variants must not be empty`);
    continue;
  }
  for (const item of model.variants) {
    variantCount += 1;
    for (const field of variantRequired) {
      if (item[field] === undefined || item[field] === null || item[field] === "") {
        errors.push(`${model.id}/${item.id || "(missing id)"}: missing ${field}`);
      }
    }
    const variantKey = `${model.id}/${item.id}`;
    if (variantIds.has(variantKey)) {
      errors.push(`${variantKey}: duplicate variant id`);
    }
    variantIds.add(variantKey);
  }
}

if (brands.length !== 8) {
  errors.push(`Expected 8 brands, found ${brands.length}`);
}
if (models.length !== 63) {
  errors.push(`Expected 63 models, found ${models.length}`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Validated ${brands.length} brands, ${models.length} models, and ${variantCount} variants.`);
}

# EV ATLAS

中国新能源汽车品牌代表车型展示网站，覆盖特斯拉、理想、极氪、小鹏、零跑、问界、阿维塔和小米共 28 款当前在售车型。

## 本地预览

直接打开 `index.html`，或在本目录运行任意静态文件服务器。

## 数据维护

- 品牌与车型数据位于 `data/models.js`。
- 车型图片位于 `assets/models`，统一裁切为 1200×675 WebP。
- 首页未来汽车主视觉源文件位于 `assets/models/tesla-model-3.webp`，透明展示资源由 `scripts/make-hero-visual.py` 生成至 `assets/hero`。
- 所有收录车型均使用品牌官网图片；官网资料链不完整的车型不会进入展示列表。
- 图片官网地址和检索记录保存在 `assets/models/sources.json`。
- 价格和续航会随年款、配置与地区变化，网站仅展示公开资料快照。

## 检查

使用 Node.js 运行：

```powershell
node scripts/validate-data.mjs
```

## 发布

项目为纯静态站点，可直接发布到 Cloudflare Pages、GitHub Pages 或其他静态托管服务。

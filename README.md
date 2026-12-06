# EV ATLAS

山西特起来汽车销售服务有限公司新能源汽车展示网站，覆盖特斯拉、理想、极氪、小鹏、零跑、问界、阿维塔和小米共 63 个当前在售车系、153 个配置版本。

## 本地预览

直接打开 `index.html`，或在本目录运行任意静态文件服务器。

## 数据维护

- 品牌与车型数据位于 `data/models.js`。
- 每款车型包含 `variants` 版本数组，站内详情路由格式为 `#/model/<model-id>`。
- 车型图片位于 `assets/models`，统一裁切为 1200×675 WebP。
- 公司标志和浏览器图标位于 `assets/brand`。
- 首页未来汽车主视觉源文件位于 `assets/models/tesla-model-3.webp`，透明展示资源由 `scripts/make-hero-visual.py` 生成至 `assets/hero`。
- 所有收录车型均使用品牌官网图片；官网资料链不完整的车型不会进入展示列表。
- 图片官网地址和检索记录保存在 `assets/models/sources.json`。
- 数据快照日期为 2026-12-06，后续不持续同步价格、优惠、版本增减或地区差异。
- 版本咨询表单为纯前端演示，不连接后端，不上传或保存姓名与手机号。

## 检查

使用 Node.js 运行：

```powershell
node scripts/validate-data.mjs
```

## 发布

项目为纯静态站点，可直接发布到 Cloudflare Pages、GitHub Pages 或其他静态托管服务。

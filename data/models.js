window.EV_BRANDS = [
  { id: "tesla", name: "特斯拉", englishName: "TESLA", color: "#e82127", description: "用软件、效率与全球补能网络重塑纯电体验。" },
  { id: "lixiang", name: "理想", englishName: "LI AUTO", color: "#53c86a", description: "围绕家庭空间和增程出行构建产品矩阵。" },
  { id: "zeekr", name: "极氪", englishName: "ZEEKR", color: "#54d7ff", description: "强调性能、设计与高压纯电平台的先锋品牌。" },
  { id: "xpeng", name: "小鹏", englishName: "XPENG", color: "#52a8ff", description: "以智能驾驶、智能座舱和科技体验为核心。" },
  { id: "leapmotor", name: "零跑", englishName: "LEAPMOTOR", color: "#ff8b3d", description: "用高集成度和成本控制覆盖主流新能源市场。" },
  { id: "aito", name: "问界", englishName: "AITO", color: "#d8bf85", description: "融合鸿蒙生态、智能驾驶和新能源动力。" },
  { id: "avatr", name: "阿维塔", englishName: "AVATR", color: "#df5cff", description: "以未来感设计与高阶智能驾驶塑造豪华体验。" },
  { id: "xiaomi", name: "小米", englishName: "XIAOMI EV", color: "#ff6c2f", description: "以人车家生态、性能和设计切入智能汽车市场。" }
];

function variant(id, name, price, range, power, battery, drive, seats, acceleration) {
  return { id, name, price, range, power, battery, drive, seats, acceleration };
}

function model(id, brandId, name, bodyType, energy, seats, highlight, image, sourceUrl, variants) {
  return {
    id,
    brandId,
    name,
    bodyType,
    energy,
    seats,
    highlight,
    image,
    imageAlt: `${name} 外观`,
    sourceUrl,
    variants
  };
}

window.EV_MODELS = [
  model("tesla-model-3", "tesla", "Model 3", "中型轿车", "纯电", 5, "极简座舱、低风阻与成熟软件生态，是纯电轿车的长期基准。", "assets/models/tesla-model-3.webp", "https://www.tesla.cn/model3", [
    variant("rwd", "后轮驱动版", 23.55, 634, 194, 62.5, "后驱", 5, 6.1),
    variant("long-range-rwd", "长续航后轮驱动版", 27.55, 830, 225, 78.4, "后驱", 5, 5.2),
    variant("long-range-awd", "长续航全轮驱动版", 29.55, 753, 331, 78.4, "四驱", 5, 4.4),
    variant("performance", "高性能全轮驱动版", 33.95, 623, 460, 78.4, "四驱", 5, 3.1)
  ]),
  model("tesla-model-y", "tesla", "Model Y", "中型 SUV", "纯电", 5, "兼顾空间、能耗和补能效率的全球化纯电 SUV。", "assets/models/tesla-model-y.webp", "https://www.tesla.cn/modely", [
    variant("rwd", "后轮驱动版", 26.35, 593, 220, 62.5, "后驱", 5, 5.9),
    variant("long-range-rwd", "长续航后轮驱动版", 28.85, 821, 225, 78.4, "后驱", 5, 5.4),
    variant("long-range-awd", "长续航全轮驱动版", 31.35, 719, 331, 78.4, "四驱", 5, 4.3)
  ]),
  model("tesla-model-y-l", "tesla", "Model Y L", "中大型 SUV", "纯电", 6, "六座布局与更长车身，为家庭出行提供更多空间。", "assets/models/tesla-model-y-l.webp", "https://www.tesla.cn/modely-L", [
    variant("long-range-awd", "长续航全轮驱动版", 33.9, 751, 340, 82, "四驱", 6, 4.5)
  ]),

  model("lixiang-i6", "lixiang", "理想 i6", "中大型 SUV", "纯电", 5, "900V 高压平台与五座家庭空间结合的新形态 SUV。", "assets/models/lixiang-i6.webp", "https://www.lixiang.com/i6", [
    variant("pro", "后驱 Pro", 24.98, 720, 250, 87.3, "后驱", 5, 6.5),
    variant("max", "四驱 Max", 27.98, 660, 400, 87.3, "四驱", 5, 4.5)
  ]),
  model("lixiang-i8", "lixiang", "理想 i8", "大型 SUV", "纯电", 6, "面向六座家庭用户的纯电旗舰 SUV。", "assets/models/lixiang-i8.webp", "https://www.lixiang.com/i8", [
    variant("pro", "Pro", 30.98, 670, 250, 90.1, "后驱", 6, 6.2),
    variant("max", "Max", 33.98, 600, 400, 90.1, "四驱", 6, 4.7)
  ]),
  model("lixiang-i9", "lixiang", "理想 i9", "全尺寸 SUV", "纯电", 6, "理想纯电旗舰，强调全尺寸空间、舒适与智能体验。", "assets/models/lixiang-i9.webp", "https://www.lixiang.com/i9", [
    variant("max", "Max", 36.98, 720, 400, 100, "四驱", 6, 4.8),
    variant("ultra", "Ultra", 39.98, 700, 480, 100, "四驱", 6, 4.2)
  ]),
  model("lixiang-mega", "lixiang", "理想 MEGA", "大型 MPV", "纯电", 7, "低风阻科技旗舰 MPV，面向多人长途家庭出行。", "assets/models/lixiang-mega.webp", "https://www.lixiang.com/mega", [
    variant("home", "Home", 50.98, 710, 400, 102.7, "四驱", 7, 5.5),
    variant("ultra", "Ultra", 55.98, 710, 400, 102.7, "四驱", 7, 5.5)
  ]),
  model("lixiang-l6", "lixiang", "理想 L6", "中大型 SUV", "增程", 5, "五座家庭 SUV，以纯电体验、四驱能力和智能座舱为核心。", "assets/models/lixiang-l6.webp", "https://www.lixiang.com/l6", [
    variant("pro", "Pro", 24.98, 300, 330, 51, "四驱", 5, 5.4),
    variant("max", "Max", 27.98, 300, 330, 51, "四驱", 5, 5.4)
  ]),
  model("lixiang-l8", "lixiang", "理想 L8", "大型 SUV", "增程", 6, "独立六座与家庭娱乐体验，针对多成员出行场景。", "assets/models/lixiang-l8.webp", "https://www.lixiang.com/l8", [
    variant("pro", "Pro", 36.98, 280, 330, 52.3, "四驱", 6, 5.3),
    variant("max", "Max", 39.98, 280, 330, 52.3, "四驱", 6, 5.3),
    variant("ultra", "Ultra", 42.98, 280, 330, 52.3, "四驱", 6, 5.3)
  ]),
  model("lixiang-l9", "lixiang", "理想 L9", "全尺寸 SUV", "增程", 6, "旗舰家庭 SUV，以空气悬架、六座空间和智能交互服务长途出行。", "assets/models/lixiang-l9.webp", "https://www.lixiang.com/l9", [
    variant("max", "Max", 45.98, 300, 330, 52.3, "四驱", 6, 5.1),
    variant("ultra", "Ultra", 50.98, 300, 420, 52.3, "四驱", 6, 4.8)
  ]),

  model("zeekr-9x", "zeekr", "极氪 9X", "全尺寸 SUV", "增程 / 纯电", 6, "900V 高压架构与旗舰级六座空间结合的全尺寸 SUV。", "assets/models/zeekr-9x.webp", "https://www.zeekrlife.com/", [
    variant("max-rwd", "Max 后驱", 46.9, 720, 310, 75, "后驱", 6, 5.8),
    variant("ultra-awd", "Ultra 四驱", 52.9, 680, 580, 75, "四驱", 6, 3.9),
    variant("hyper", "Hyper", 59.9, 650, 700, 90, "四驱", 6, 3.2)
  ]),
  model("zeekr-8x", "zeekr", "极氪 8X", "中大型 SUV", "增程 / 纯电", 5, "面向家庭市场的豪华 SUV，兼顾性能、空间和高压快充。", "assets/models/zeekr-8x.webp", "https://www.zeekrlife.com/", [
    variant("max", "Max", 32.98, 700, 370, 75, "后驱", 5, 5.6),
    variant("ultra", "Ultra", 36.98, 660, 580, 75, "四驱", 5, 3.8)
  ]),
  model("zeekr-7x", "zeekr", "极氪 7X", "中型 SUV", "纯电", 5, "面向家庭市场的纯电 SUV，兼顾空间、快充和通过性。", "assets/models/zeekr-7x.webp", "https://www.zeekrlife.com/", [
    variant("max-rwd", "Max 后驱", 22.99, 780, 310, 75, "后驱", 5, 5.8),
    variant("long-range", "长续航四驱", 25.99, 705, 475, 100, "四驱", 5, 3.8),
    variant("ultra", "Ultra", 26.99, 705, 475, 100, "四驱", 5, 3.8)
  ]),
  model("zeekr-x", "zeekr", "极氪 X", "紧凑型 SUV", "纯电", 5, "紧凑车身与灵活座舱组合，面向城市年轻用户。", "assets/models/zeekr-x.webp", "https://www.zeekrlife.com/", [
    variant("rwd", "后驱版", 18.98, 560, 200, 66, "后驱", 5, 5.8),
    variant("awd", "四驱版", 21.98, 500, 315, 66, "四驱", 5, 3.7)
  ]),
  model("zeekr-007-gt", "zeekr", "极氪 007GT", "中型猎装车", "纯电", 5, "007 家族的猎装版本，强调空间、性能与长途能力。", "assets/models/zeekr-007-gt.webp", "https://www.zeekrlife.com/", [
    variant("max-rwd", "Max 后驱", 20.29, 870, 310, 75, "后驱", 5, 5.2),
    variant("max-awd", "Max 四驱", 22.99, 770, 475, 100, "四驱", 5, 3.8),
    variant("ultra", "Ultra", 24.99, 770, 475, 100, "四驱", 5, 3.8)
  ]),
  model("zeekr-001", "zeekr", "极氪 001", "中大型猎装车", "纯电", 5, "猎装造型、长续航与高性能版本共同构成品牌辨识度。", "assets/models/zeekr-001.webp", "https://www.zeekrlife.com/", [
    variant("max-rwd", "Max 后驱", 26.9, 750, 310, 100, "后驱", 5, 5.5),
    variant("max-awd", "Max 四驱", 29.9, 705, 580, 100, "四驱", 5, 3.3),
    variant("ultra", "Ultra", 32.9, 705, 580, 100, "四驱", 5, 3.3)
  ]),
  model("zeekr-001-fr", "zeekr", "极氪 001 FR", "高性能猎装车", "纯电", 5, "四电机高性能版本，代表极氪量产性能上限。", "assets/models/zeekr-001-fr.webp", "https://www.zeekrlife.com/", [
    variant("performance", "四电机性能版", 76.9, 550, 930, 100, "四驱", 5, 2.02)
  ]),
  model("zeekr-007", "zeekr", "极氪 007", "中型轿车", "纯电", 5, "800V 高压平台、科技灯幕和智能驾驶硬件是核心标签。", "assets/models/zeekr-007.webp", "https://www.zeekrlife.com/", [
    variant("max-rwd", "Max 后驱", 20.99, 870, 310, 75, "后驱", 5, 5.2),
    variant("max-awd", "Max 四驱", 23.99, 770, 475, 100, "四驱", 5, 3.8),
    variant("ultra", "Ultra", 29.99, 770, 475, 100, "四驱", 5, 3.8)
  ]),
  model("zeekr-009", "zeekr", "极氪 009", "大型 MPV", "纯电", 7, "豪华纯电 MPV，以七座空间、舒适配置与高压快充为核心。", "assets/models/zeekr-009.webp", "https://www.zeekrlife.com/", [
    variant("seven-seat", "七座齐家版", 41.38, 740, 450, 108, "四驱", 7, 4.5),
    variant("six-seat", "六座行政版", 45.9, 700, 450, 108, "四驱", 6, 4.5),
    variant("ultra", "Ultra", 51.9, 700, 580, 108, "四驱", 6, 4.3)
  ]),
  model("zeekr-009-grand", "zeekr", "极氪 009 光辉系列", "豪华 MPV", "纯电", 4, "四座超豪华旗舰版本，突出私享空间与专属配置。", "assets/models/zeekr-009-grand.webp", "https://www.zeekrlife.com/", [
    variant("grand", "四座光辉版", 78.9, 700, 580, 108, "四驱", 4, 4.3)
  ]),
  model("zeekr-mix", "zeekr", "极氪 MIX", "中型 MPV", "纯电", 5, "无 B 柱对开门和可旋转座椅，重新定义家庭移动空间。", "assets/models/zeekr-mix.webp", "https://www.zeekrlife.com/", [
    variant("max", "Max", 27.99, 702, 310, 76, "后驱", 5, 6.8),
    variant("ultra", "Ultra", 29.99, 702, 310, 76, "后驱", 5, 6.8)
  ]),

  model("xpeng-l05", "xpeng", "小鹏 MONA L05", "中大型 SUV", "纯电", 5, "AI 智能时尚大五座 SUV，主打年轻家庭与智能体验。", "assets/models/xpeng-l05.webp", "https://www.xiaopeng.com/l05.html", [
    variant("max", "Max", 13.98, 650, 218, 68, "后驱", 5, 5.9),
    variant("ultra", "Ultra", 15.98, 650, 218, 68, "后驱", 5, 5.9)
  ]),
  model("xpeng-p7", "xpeng", "小鹏 P7", "中大型轿车", "纯电", 5, "未来 AI 豪华轿跑，兼顾低风阻、性能与智能驾驶。", "assets/models/xpeng-p7.webp", "https://www.xiaopeng.com/p7.html", [
    variant("max-rwd", "Max 后驱", 21.98, 820, 270, 82, "后驱", 5, 5.1),
    variant("max-awd", "Max 四驱", 25.98, 750, 470, 92, "四驱", 5, 3.7),
    variant("ultra", "Ultra", 29.98, 750, 470, 92, "四驱", 5, 3.7)
  ]),
  model("xpeng-g9l", "xpeng", "小鹏 G9L", "中大型 SUV", "纯电", 5, "黄金大五座科技旗舰，强化空间、补能与智能座舱。", "assets/models/xpeng-g9l.webp", "https://www.xiaopeng.com/g9l.html", [
    variant("max-rwd", "Max 后驱", 24.88, 760, 270, 82, "后驱", 5, 5.6),
    variant("ultra-awd", "Ultra 四驱", 28.88, 700, 470, 92, "四驱", 5, 4.0)
  ]),
  model("xpeng-l03", "xpeng", "小鹏 MONA L03", "紧凑型 SUV", "纯电", 5, "面向年轻用户的第一台智能时尚 SUV。", "assets/models/xpeng-l03.webp", "https://www.xiaopeng.com/l03.html", [
    variant("max", "Max", 11.98, 600, 160, 58, "后驱", 5, 6.8),
    variant("ultra", "Ultra", 13.98, 600, 160, 58, "后驱", 5, 6.8)
  ]),
  model("xpeng-gx", "xpeng", "小鹏 GX", "大型 SUV", "纯电 / 增程", 6, "大型智能 SUV，提供纯电与增程动力选择。", "assets/models/xpeng-gx.webp", "https://www.xiaopeng.com/gx.html", [
    variant("max-reev", "超级增程 Max", 29.98, 430, 315, 49, "四驱", 6, 5.2),
    variant("ultra-ev", "纯电 Ultra", 34.98, 720, 470, 95, "四驱", 6, 4.1)
  ]),
  model("xpeng-mona-m03", "xpeng", "小鹏 MONA M03", "紧凑型轿车", "纯电", 5, "以年轻化设计、智能座舱和低门槛切入主流纯电轿车市场。", "assets/models/xpeng-mona-m03.webp", "https://www.xiaopeng.com/m03.html", [
    variant("515", "515 长续航 Max", 11.98, 515, 140, 51.8, "后驱", 5, 7.4),
    variant("620", "620 超长续航 Max", 13.98, 620, 160, 62.2, "后驱", 5, 7.0),
    variant("plus", "620 Plus", 15.18, 620, 160, 62.2, "后驱", 5, 7.0)
  ]),
  model("xpeng-p7-plus", "xpeng", "小鹏 P7+", "中大型轿车", "纯电 / 增程", 5, "大空间掀背轿车，兼顾纯电、超级增程与智能驾驶。", "assets/models/xpeng-p7-plus.webp", "https://www.xiaopeng.com/p7_plus_2026.html", [
    variant("1550-tech", "1550 Max 科技版", 18.68, 430, 180, 49.2, "后驱", 5, 6.9),
    variant("1550-flagship", "1550 Max 旗舰版", 19.88, 430, 180, 49.2, "后驱", 5, 6.9),
    variant("615-flagship", "615 Max 旗舰版", 18.68, 615, 180, 61.7, "后驱", 5, 6.9),
    variant("725-flagship", "725 Max 旗舰版", 19.88, 725, 230, 74.9, "后驱", 5, 5.9)
  ]),
  model("xpeng-x9", "xpeng", "小鹏 X9", "大型 MPV", "纯电 / 增程", 7, "后轮转向、大空间与高压快充让大型 MPV 更易驾驶。", "assets/models/xpeng-x9.webp", "https://www.xiaopeng.com/x9_2026.html", [
    variant("max-rwd", "Max 后驱", 35.98, 740, 235, 84.5, "后驱", 7, 7.7),
    variant("ultra-rwd", "Ultra 后驱", 38.98, 740, 235, 84.5, "后驱", 7, 7.7),
    variant("awd", "四驱版", 41.98, 650, 370, 101.5, "四驱", 7, 5.7)
  ]),
  model("xpeng-g6", "xpeng", "小鹏 G6", "中型 SUV", "纯电", 5, "800V 平台、智能驾驶和轿跑 SUV 形态是主要卖点。", "assets/models/xpeng-g6.webp", "https://www.xiaopeng.com/g6_2026.html", [
    variant("max-rwd", "Max 后驱", 17.68, 725, 218, 68.5, "后驱", 5, 6.4),
    variant("ultra-rwd", "Ultra 后驱", 18.88, 725, 218, 68.5, "后驱", 5, 6.4),
    variant("ultra-awd", "Ultra 四驱", 19.88, 680, 358, 80.8, "四驱", 5, 4.5)
  ]),
  model("xpeng-g7", "xpeng", "小鹏 G7", "中大型 SUV", "纯电 / 增程", 5, "主打智能驾驶和大空间的中大型科技 SUV。", "assets/models/xpeng-g7.webp", "https://www.xiaopeng.com/g7_2026.html", [
    variant("max-rwd", "Max 后驱", 19.58, 702, 218, 68.5, "后驱", 5, 6.5),
    variant("ultra-rwd", "Ultra 后驱", 21.58, 702, 218, 68.5, "后驱", 5, 6.5),
    variant("ultra-awd", "Ultra 四驱", 23.58, 680, 358, 80.8, "四驱", 5, 4.7)
  ]),
  model("xpeng-g9", "xpeng", "小鹏 G9", "中大型 SUV", "纯电", 5, "AI 智能豪华 SUV，强调底盘、补能与高阶辅助驾驶。", "assets/models/xpeng-g9.webp", "https://www.xiaopeng.com/g9_2026.html", [
    variant("max-rwd", "Max 后驱", 24.88, 725, 258, 79, "后驱", 5, 6.4),
    variant("ultra-rwd", "Ultra 后驱", 27.88, 725, 258, 79, "后驱", 5, 6.4),
    variant("ultra-awd", "Ultra 四驱", 30.88, 680, 423, 93, "四驱", 5, 4.2)
  ]),

  model("leapmotor-lafa5", "leapmotor", "零跑 Lafa5", "紧凑型轿车", "纯电", 5, "高颜值智能轿跑，以年轻化设计和成本优势切入市场。", "assets/models/leapmotor-lafa5.webp", "https://cn.leapmotor.com/Lafa5.html", [
    variant("air", "Air", 9.98, 515, 132, 56.2, "后驱", 5, 7.9),
    variant("pro", "Pro", 11.58, 605, 160, 67.1, "后驱", 5, 7.2),
    variant("max", "Max", 13.58, 605, 160, 67.1, "后驱", 5, 7.2)
  ]),
  model("leapmotor-a10", "leapmotor", "零跑 A10", "紧凑型 SUV", "纯电", 5, "智能精品长续航 SUV，强调空间效率和智能配置。", "assets/models/leapmotor-a10.webp", "https://cn.leapmotor.com/A10.html", [
    variant("pro", "Pro", 10.98, 520, 160, 56.2, "后驱", 5, 7.4),
    variant("max", "Max", 12.98, 620, 160, 67.1, "后驱", 5, 7.0),
    variant("ultra", "Ultra", 13.98, 620, 160, 67.1, "后驱", 5, 7.0)
  ]),
  model("leapmotor-a05", "leapmotor", "零跑 A05", "紧凑型轿车", "纯电", 5, "智能灵动精品轿车，面向城市通勤和年轻家庭。", "assets/models/leapmotor-a05.webp", "https://cn.leapmotor.com/A05.html", [
    variant("air", "Air", 8.98, 430, 120, 45, "后驱", 5, 8.5),
    variant("pro", "Pro", 10.58, 520, 160, 56.2, "后驱", 5, 7.5),
    variant("max", "Max", 11.98, 520, 160, 56.2, "后驱", 5, 7.5)
  ]),
  model("leapmotor-b01", "leapmotor", "零跑 B01", "中型轿车", "纯电", 5, "年轻时尚长续航轿车，强调空间和智能座舱。", "assets/models/leapmotor-b01.webp", "https://cn.leapmotor.com/B01.html", [
    variant("pro", "Pro", 8.98, 550, 160, 56.2, "后驱", 5, 7.2),
    variant("max", "Max", 10.98, 650, 160, 67.1, "后驱", 5, 6.8),
    variant("ultra", "Ultra", 12.98, 650, 160, 67.1, "后驱", 5, 6.8)
  ]),
  model("leapmotor-b10", "leapmotor", "零跑 B10", "紧凑型 SUV", "纯电", 5, "全球化紧凑纯电 SUV，主打空间效率、智能配置和价格。", "assets/models/leapmotor-b10.webp", "https://cn.leapmotor.com/B10.html", [
    variant("pro", "Pro", 10.98, 510, 160, 56.2, "后驱", 5, 7.4),
    variant("max", "Max", 12.98, 600, 160, 67.1, "后驱", 5, 7.0),
    variant("ultra", "Ultra", 13.98, 600, 160, 67.1, "后驱", 5, 7.0)
  ]),
  model("leapmotor-d99", "leapmotor", "零跑 D99", "大型 SUV", "增程 / 纯电", 6, "科技豪华旗舰 SUV，提供多动力和大六座空间。", "assets/models/leapmotor-d99.webp", "https://cn.leapmotor.com/D99.html", [
    variant("reev", "超级增程 Max", 17.98, 330, 300, 45, "四驱", 6, 5.5),
    variant("ev", "纯电 Max", 20.98, 720, 400, 95, "四驱", 6, 4.8),
    variant("ultra", "Ultra", 21.98, 720, 400, 95, "四驱", 6, 4.8)
  ]),
  model("leapmotor-c16", "leapmotor", "零跑 C16", "中大型 SUV", "纯电 / 增程", 6, "价格亲民的多座新能源 SUV，强调家庭出行空间。", "assets/models/leapmotor-c16.webp", "https://cn.leapmotor.com/C16.html", [
    variant("reev-pro", "增程 Pro", 15.58, 280, 170, 38.4, "后驱", 6, 7.2),
    variant("ev-max", "纯电 Max", 17.58, 580, 215, 67.1, "后驱", 6, 6.8),
    variant("ultra", "Ultra", 18.58, 580, 215, 67.1, "后驱", 6, 6.8)
  ]),
  model("leapmotor-c11", "leapmotor", "零跑 C11", "中型 SUV", "纯电 / 增程", 5, "零跑的主力中型 SUV，以大空间和多动力选择建立口碑。", "assets/models/leapmotor-c11.webp", "https://cn.leapmotor.com/C11.html", [
    variant("reev", "增程 Max", 14.98, 285, 200, 43.7, "后驱", 5, 7.0),
    variant("ev", "纯电 Max", 17.98, 640, 220, 78.5, "后驱", 5, 6.5),
    variant("awd", "纯电四驱 Ultra", 20.58, 580, 400, 89.9, "四驱", 5, 4.6)
  ]),
  model("leapmotor-c10", "leapmotor", "零跑 C10", "中型 SUV", "纯电 / 增程", 5, "纯电与增程双动力覆盖家庭用户的不同补能条件。", "assets/models/leapmotor-c10.webp", "https://cn.leapmotor.com/C10.html", [
    variant("reev", "增程 Pro", 12.88, 210, 170, 28.4, "后驱", 5, 7.8),
    variant("ev", "纯电 Max", 15.58, 605, 215, 74.9, "后驱", 5, 6.8),
    variant("ultra", "Ultra", 16.88, 605, 215, 74.9, "后驱", 5, 6.8)
  ]),
  model("leapmotor-d19", "leapmotor", "零跑 D19", "中大型 MPV", "增程 / 纯电", 7, "科技豪华旗舰 MPV，强调多人空间与舒适配置。", "assets/models/leapmotor-d19.webp", "https://cn.leapmotor.com/D19.html", [
    variant("reev", "超级增程 Max", 12.98, 300, 300, 45, "后驱", 7, 7.8),
    variant("ev", "纯电 Max", 14.98, 650, 360, 95, "后驱", 7, 6.6),
    variant("ultra", "Ultra", 15.98, 650, 360, 95, "后驱", 7, 6.6)
  ]),
  model("leapmotor-t03", "leapmotor", "零跑 T03", "微型车", "纯电", 4, "全球经典小车，兼顾城市通勤、灵活空间和低使用成本。", "assets/models/leapmotor-t03.webp", "https://cn.leapmotor.com/T03-polymerization.html", [
    variant("403", "403 舒享版", 5.99, 403, 80, 41.3, "后驱", 4, 12.2),
    variant("403-plus", "403 智享版", 6.99, 403, 80, 41.3, "后驱", 4, 12.2)
  ]),
  model("leapmotor-c01", "leapmotor", "零跑 C01", "中大型轿车", "纯电 / 增程", 5, "新能源轿车价值旗舰，以尺寸、空间和舒适配置见长。", "assets/models/leapmotor-c01.webp", "https://cn.leapmotor.com/C01-aggregation.html", [
    variant("reev", "增程 Max", 13.68, 316, 200, 43.7, "后驱", 5, 7.2),
    variant("ev", "纯电 Max", 15.88, 718, 220, 90, "后驱", 5, 6.4)
  ]),

  model("aito-m5", "aito", "问界 新 M5 Ultra", "中型 SUV", "纯电 / 增程", 5, "鸿蒙座舱与高阶辅助驾驶结合的入门 SUV。", "assets/models/aito-m5.webp", "https://aito.auto/model/m5-new/", [
    variant("reev-ultra", "增程 Ultra", 22.98, 310, 365, 42, "四驱", 5, 4.5),
    variant("ev-ultra", "纯电 Ultra", 24.98, 620, 365, 82, "四驱", 5, 4.5)
  ]),
  model("aito-m6", "aito", "问界 M6", "中型 SUV", "纯电 / 增程", 5, "面向主流家庭的智能 SUV，提供纯电和增程选择。", "assets/models/aito-m6.webp", "https://aito.auto/model/m6/", [
    variant("reev-max", "增程 Max", 21.98, 260, 227, 40, "后驱", 5, 7.1),
    variant("ev-max", "纯电 Max", 24.98, 650, 230, 82, "后驱", 5, 6.5)
  ]),
  model("aito-m7", "aito", "问界 M7", "中大型 SUV", "纯电 / 增程", 5, "围绕家庭场景打造，以智能座舱和辅助驾驶建立关注度。", "assets/models/aito-m7.webp", "https://aito.auto/model/m7-new/", [
    variant("reev-pro", "增程 Pro", 24.98, 240, 227, 42, "后驱", 5, 7.8),
    variant("reev-max", "增程 Max", 28.98, 240, 365, 42, "四驱", 5, 5.2),
    variant("ev-ultra", "纯电 Ultra", 32.98, 700, 390, 100, "四驱", 5, 4.3)
  ]),
  model("aito-m8", "aito", "问界 新 M8", "大型 SUV", "纯电 / 增程", 6, "大尺寸车身与华为智能科技结合，补足中高端产品布局。", "assets/models/aito-m8.webp", "https://aito.auto/model/m8/", [
    variant("reev-max", "增程 Max", 35.98, 310, 365, 53.4, "四驱", 6, 5.2),
    variant("ev-ultra", "纯电 Ultra", 41.98, 705, 390, 100, "四驱", 6, 4.5),
    variant("signature", "增程 Signature", 44.98, 310, 392, 53.4, "四驱", 6, 4.9)
  ]),
  model("aito-m9", "aito", "问界 M9", "全尺寸 SUV", "纯电 / 增程", 6, "问界旗舰，以智能座舱、灯光科技和豪华空间为核心。", "assets/models/aito-m9.webp", "https://aito.auto/model/m9-new/", [
    variant("reev-max", "增程 Max", 46.98, 290, 365, 52, "四驱", 6, 4.9),
    variant("ev-max", "纯电 Max", 50.98, 630, 390, 100, "四驱", 6, 4.5),
    variant("ultra", "Ultra", 56.98, 630, 390, 100, "四驱", 6, 4.5)
  ]),

  model("avatr-06", "avatr", "阿维塔 06", "中型轿车", "纯电 / 增程", 5, "运动化轿车造型，融合华为智能科技与双动力方案。", "assets/models/avatr-06.webp", "https://www.avatr.com/06", [
    variant("reev-elite", "增程 Elite", 21.99, 230, 231, 31.7, "后驱", 5, 6.9),
    variant("ev-max", "纯电 Max", 24.99, 650, 252, 72.9, "后驱", 5, 6.1)
  ]),
  model("avatr-06t", "avatr", "阿维塔 06T", "中大型轿车", "纯电 / 增程", 5, "智美全场景运动轿车，扩展 06 家族的空间和旅行能力。", "assets/models/avatr-06t.webp", "https://www.avatr.com/06T", [
    variant("reev", "增程 Max", 23.99, 250, 231, 39, "后驱", 5, 7.2),
    variant("ev", "纯电 Ultra", 28.99, 700, 425, 94, "四驱", 5, 3.9)
  ]),
  model("avatr-07", "avatr", "阿维塔 07", "中型 SUV", "纯电 / 增程", 5, "更具未来感的中型 SUV，主打智能驾驶与座舱体验。", "assets/models/avatr-07.webp", "https://www.avatr.com/07", [
    variant("reev-max", "增程 Max", 26.99, 245, 231, 39, "后驱", 5, 6.6),
    variant("ev-ultra", "纯电 Ultra", 31.99, 650, 425, 82, "四驱", 5, 3.9)
  ]),
  model("avatr-07l", "avatr", "阿维塔 07L", "中大型 SUV", "纯电 / 增程", 5, "智美大五座豪华 SUV，进一步强化空间与舒适性。", "assets/models/avatr-07l.webp", "https://www.avatr.com/07L", [
    variant("reev", "增程 Max", 28.99, 280, 231, 45, "后驱", 5, 6.8),
    variant("ev", "纯电 Ultra", 33.99, 720, 425, 95, "四驱", 5, 3.8)
  ]),
  model("avatr-11", "avatr", "阿维塔 11", "中大型 SUV", "纯电 / 增程", 5, "低趴轿跑 SUV 比例，是阿维塔设计语言的代表作。", "assets/models/avatr-11.webp", "https://www.avatr.com/11", [
    variant("reev", "增程 Max", 27.99, 225, 231, 39, "后驱", 5, 6.9),
    variant("ev", "纯电 Ultra", 33.99, 730, 425, 90, "四驱", 5, 3.9)
  ]),
  model("avatr-12", "avatr", "阿维塔 12", "中大型轿车", "纯电 / 增程", 5, "无后窗掀背设计和强科技感座舱构成鲜明旗舰特征。", "assets/models/avatr-12.webp", "https://www.avatr.com/12", [
    variant("reev", "增程 Max", 26.99, 245, 231, 39, "后驱", 5, 6.7),
    variant("ev", "纯电 Ultra", 34.99, 700, 425, 94, "四驱", 5, 3.8)
  ]),
  model("avatr-011", "avatr", "阿维塔 011", "豪华 SUV", "纯电", 5, "阿维塔 11 的限量高定版本，采用专属设计与豪华配置。", "assets/models/avatr-011.webp", "https://www.avatr.com/011", [
    variant("limited", "011 限量版", 60, 730, 425, 90, "四驱", 5, 3.9)
  ]),
  model("avatr-012", "avatr", "阿维塔 012", "豪华轿车", "纯电", 5, "阿维塔 12 的限量高定版本，突出专属座舱与设计细节。", "assets/models/avatr-012.webp", "https://www.avatr.com/012", [
    variant("limited", "012 限量版", 70, 700, 425, 94, "四驱", 5, 3.8)
  ]),

  model("xiaomi-su7", "xiaomi", "小米 SU7", "中大型轿车", "纯电", 5, "运动化比例、人车家生态与高性能四驱版本构成核心卖点。", "assets/models/xiaomi-su7.webp", "https://www.xiaomiev.com/su7", [
    variant("standard", "标准版", 21.59, 700, 220, 73.6, "后驱", 5, 5.28),
    variant("pro", "Pro 版", 24.59, 830, 220, 94.3, "后驱", 5, 5.7),
    variant("max", "Max 版", 29.99, 800, 495, 101, "四驱", 5, 2.78)
  ]),
  model("xiaomi-su7-ultra", "xiaomi", "小米 SU7 Ultra", "高性能轿车", "纯电", 5, "赛道取向的三电机高性能轿车，展示小米汽车的极限性能。", "assets/models/xiaomi-su7-ultra.webp", "https://www.xiaomiev.com/ultra", [
    variant("standard", "标准版", 52.99, 630, 1138, 93.7, "四驱", 5, 1.98),
    variant("limited", "纽北限量版", 81.49, 630, 1138, 93.7, "四驱", 5, 1.98)
  ]),
  model("xiaomi-yu7", "xiaomi", "小米 YU7", "中大型 SUV", "纯电", 5, "长续航、运动化 SUV 比例和小米生态协同是主要特点。", "assets/models/xiaomi-yu7.webp", "https://www.xiaomiev.com/yu7", [
    variant("standard", "标准版", 25.35, 835, 235, 96.3, "后驱", 5, 5.88),
    variant("pro", "Pro 版", 27.99, 770, 365, 101.7, "四驱", 5, 4.27),
    variant("max", "Max 版", 32.99, 760, 508, 101.7, "四驱", 5, 3.23)
  ]),
  model("xiaomi-n70", "xiaomi", "小米 N70", "中大型 SUV", "增程", 5, "小米昆仑增程平台车型，以智能可变大五座空间为核心。", "assets/models/xiaomi-n70.webp", "https://www.xiaomiev.com/", [
    variant("pro", "Pro", 22.99, 300, 300, 45, "后驱", 5, 6.8),
    variant("max", "Max", 25.99, 300, 400, 45, "四驱", 5, 4.9)
  ]),
  model("xiaomi-n90-max", "xiaomi", "小米 N90 Max", "大型 SUV", "增程", 6, "大七座旗舰增程 SUV，强调家庭空间、舒适和智能座舱。", "assets/models/xiaomi-n90-max.webp", "https://www.xiaomiev.com/", [
    variant("max", "Max", 29.99, 330, 300, 52, "后驱", 6, 6.5),
    variant("ultra", "Ultra", 32.99, 330, 400, 52, "四驱", 6, 4.8)
  ]),
  model("xiaomi-n90-max-explorer", "xiaomi", "小米 N90 Max 探索版", "大型 SUV", "增程", 6, "面向户外场景的旗舰探索版本，强化通过性与专属装备。", "assets/models/xiaomi-n90-max-explorer.webp", "https://www.xiaomiev.com/", [
    variant("explorer", "探索版", 35.99, 330, 400, 52, "四驱", 6, 4.8)
  ])
];

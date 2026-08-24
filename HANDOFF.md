# PoolHaus 独立电商网站 — 交接文档

## 一、项目概述

| 项目 | 详情 |
|---|---|
| 品牌名 | PoolHaus |
| 品类 | Pool & Spa Maintenance（泳池与家庭 Spa 维护工具） |
| 技术栈 | Next.js 16.3 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion + Zustand |
| 产品数 | 93 个真实产品（Shopify CDN 真实图片） |
| 分类数 | 4 个（pool-nets / pipe-cleaning / pool-covers / spa-tools） |
| 锚定商品 | Floating Spa & Pool Thermometer $4.99 |
| 社媒按钮 | 全站无（死规定） |
| 退货窗口 | 7 天（非 30 天） |
| 工作目录 | E:\web\web35 |

## 二、设计系统 — Coastal Atelier

```
主色 Primary:    #0A4D5C (深海绿 Deep Teal)
辅色 Accent:     #C97B5A (陶土橙 Terracotta)
背景 Surface:    #F4F1EC (暖奶油 Warm Cream)
深色 Dark:       #073640 (午夜青 Midnight Teal)
文字 Ink:        #1A2E33 (墨黑青)
灰文 Muted:      #6B8A91 (雾青灰)
字体 Display:    Cabinet Grotesk (Fontshare CDN)
字体 Body:       Manrope (Google Fonts)
```

## 三、当前文件结构

```
src/
├── app/
│   ├── layout.tsx              # 根布局（Header+Footer+CartDrawer+CookieBanner+Toast）
│   ├── page.tsx                # 首页 8 区段
│   ├── globals.css             # CSS 变量 + 命名 class + keyframes
│   ├── icon.svg                # favicon
│   ├── shop/
│   │   ├── page.tsx            # Shop 全部产品（Suspense）
│   │   ├── ShopContent.tsx     # 客户端组件（筛选+排序）
│   │   └── [category]/page.tsx # 分类页（generateStaticParams）
│   ├── product/
│   │   └── [slug]/
│   │       ├── page.tsx        # 产品详情（generateStaticParams）
│   │       └── ProductDetail.tsx # 客户端组件（画廊+变体+加购）
│   ├── cart/
│   │   ├── page.tsx
│   │   └── CartView.tsx
│   ├── checkout/
│   │   ├── page.tsx
│   │   ├── CheckoutView.tsx    # 三步表单
│   │   └── confirmation/page.tsx
│   ├── auth/
│   │   ├── login/              # LoginForm.tsx
│   │   └── register/           # RegisterForm.tsx
│   ├── about/page.tsx
│   ├── contact/
│   │   ├── page.tsx
│   │   └── ContactForm.tsx
│   ├── faq/
│   │   ├── page.tsx
│   │   └── FAQItem.tsx
│   ├── policies/
│   │   ├── PolicyLayout.tsx    # 共享布局组件
│   │   ├── shipping/page.tsx
│   │   ├── returns/page.tsx    # 7天退货
│   │   ├── refund/page.tsx
│   │   ├── privacy/page.tsx    # CCPA
│   │   ├── terms/page.tsx      # JAMS仲裁+集体诉讼豁免+特拉华州
│   │   ├── warranty/page.tsx   # 电子1年/非电子90天
│   │   ├── cookie/page.tsx
│   │   ├── prop65/page.tsx     # 加州Prop65
│   │   └── accessibility/page.tsx # WCAG 2.1 AA
│   └── sitemap.ts
├── components/
│   ├── layout/
│   │   ├── Header.tsx          # sticky + 分类下拉
│   │   ├── Footer.tsx          # 无社媒 + Do Not Sell + Prop65 + Cookie + Accessibility
│   │   ├── CartDrawer.tsx      # 居中弹窗 + 免运费进度条
│   │   └── CookieBanner.tsx    # "Got it" 单按钮
│   ├── home/
│   │   ├── Hero.tsx            # 水波纹SVG + 渐变 + stagger
│   │   ├── TrustBar.tsx
│   │   ├── CategoryGrid.tsx
│   │   ├── FeaturedProducts.tsx
│   │   ├── ContentGuide.tsx
│   │   ├── BrandProof.tsx
│   │   ├── BrandStory.tsx
│   │   └── Newsletter.tsx
│   ├── product/
│   │   └── ProductCard.tsx     # hover动画 + 快速加购
│   ├── payment/
│   │   └── PaymentIcons.tsx    # 7个SVG图标，无文字
│   └── ui/
│       └── Toast.tsx
├── config/
│   └── site.ts                 # 站点配置 + 4个分类 + navLinks + policyLinks
├── lib/
│   ├── types.ts                # Product / Category / CartItem / NavItem
│   ├── utils.ts                # cn / formatPrice / slugify
│   ├── store.ts                # Zustand (cart + toast) + persist
│   └── data/
│       └── products.ts         # 93个真实产品数据
└── public/
    └── robots.txt
```

## 四、产品数据状态

| 分类 | 数量 | 图片来源 |
|---|---|---|
| pool-nets | 17 | cdn.shopify.com（大部分1张图） |
| pipe-cleaning | 25 | cdn.shopify.com（1-5张图） |
| pool-covers | 25 | cdn.shopify.com（1-5张图，DuraTherm系列共享尺寸图） |
| spa-tools | 26 | cdn.shopify.com + m.media-amazon.com（锚定商品） |
| **总计** | **93** | **165张真实图片** |

### 数据来源
- poolsupply4less.com — 250 products (Shopify JSON)
- poolgeek.com — 250 products
- thepoolfactory.com — 250 products
- spadepot.com — 250 products
- swimoutlet.com — 250 products
- 原始数据缓存在：`C:\Users\app\.local\share\opencode\tool-output\tool_fd*.txt`

### 已知限制
- pool-nets 分类大部分产品仅 1 张图片（Shopify 源数据限制）
- DuraTherm Spa Cover 系列共享尺寸图表（同类产品不同颜色）
- 部分产品描述由 title + tags 生成（源数据 body_html 为空时）

## 五、合规状态

| 检查项 | 状态 |
|---|---|
| 退货窗口 7 天 | ✅ |
| 30-day 残留 | ✅ 仅 Terms 仲裁 opt-out（非退货） |
| 社媒按钮 | ✅ 全站零 |
| 支付图标 SVG | ✅ 7个（Visa/MC/AmEx/PayPal/ApplePay/GooglePay/Discover） |
| 政策页 | ✅ 9个完整 |
| Footer 必含 | ✅ Do Not Sell + Prop65 + Cookie + Accessibility |
| CCPA | ✅ |
| JAMS 仲裁 | ✅ |
| Prop 65 | ✅ |
| WCAG 2.1 AA | ✅ |
| 无编造信息 | ✅ 无评价/评分/ASIN |
| 地址占位符 | ✅ [Company Address Line 1] |

## 六、构建状态

```
✓ npx next build 通过
✓ 124 static pages generated
✓ 0 errors
⚠️ CSS warning: @theme inline (Tailwind v4 语法，不影响功能)
```

## 七、Dev Server 问题

Dev server 可启动（HTTP 200 验证通过），但用户因代理（VPN/Clash）无法通过浏览器访问 localhost:3200。

### 解决方案
1. 代理软件设置 localhost 直连（bypass localhost / 127.0.0.1）
2. 临时关闭代理
3. 用局域网 IP 访问 http://192.168.8.106:3200
4. 或在 Codex 新会话中用 `npx next dev -p 3200` 重新启动

## 八、待部署后替换的占位符

- [ ] 公司注册名和地址（搜索 `[Company Address`）
- [ ] 支付网关 API 密钥
- [ ] 邮件服务配置（SMTP）
- [ ] Google Analytics ID
- [ ] Facebook Pixel ID
- [ ] 域名 DNS 指向
- [ ] SSL 证书
- [ ] 客服电话和邮箱
- [ ] sitemap.ts 中的 `https://poolhaus.com` 改为真实域名

## 九、全站通用规则（后续所有网站必须遵循）

1. 每个网站必须有 1 个 $3.99-$6.99 低价商品，与品类相关
2. 删除所有社媒按钮，不保留任何社交媒体链接/图标
3. 产品图片与产品信息必须高度相关，不相关则整条删除重新抓取
4. 退货窗口 7 天（非 30 天）
5. 不编造评价/评分/ASIN/创始故事
6. 图片质量：高清、无水印、无 SVG 占位图

## 十、脚本工具

| 脚本 | 用途 |
|---|---|
| scripts/fetch-products.mjs | 初版产品抓取（已弃用） |
| scripts/fetch-products-v2.mjs | v2 抓取（已弃用） |
| scripts/fetch-products-v3.mjs | v3 抓取（已弃用） |
| scripts/fetch-final.mjs | 最终版抓取脚本（含分类搜索+标题校验） |
| scripts/rebuild-final.mjs | 当前使用的重建脚本（允许1张图） |
| scripts/cleanup-products.mjs | 清理误分类产品 |
| scripts/validate-products.mjs | 标题-分类相关性校验 |
| scripts/fix-mismatches.mjs | 修复不匹配产品 |
| scripts/fix-images.mjs | 去重图片 |
| scripts/remove-chemical.mjs | 移除化学品 |

## 十一、关键命令

```bash
# 安装依赖
cd E:\web\web35 && npm install

# 开发模式
npx next dev -p 3200

# 生产构建
npx next build

# 生产模式运行
npx next start -p 3200

# 重建产品数据
node scripts/rebuild-final.mjs

# 审计产品
node -e "const fs=require('fs'); const raw=fs.readFileSync('src/lib/data/products.ts','utf-8'); const m=raw.match(/products:\s*Product\[\]\s*=\s*(\[[\s\S]*?\])\s*;\s*\n/); const arr=JSON.parse(m[1]); console.log('Total:',arr.length); const byCat={}; arr.forEach(p=>{byCat[p.category]=(byCat[p.category]||0)+1}); console.log('Distribution:',JSON.stringify(byCat))"
```

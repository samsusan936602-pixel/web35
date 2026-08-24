# PoolHaus 网站 — Codex 继续工作提示词

复制以下内容粘贴到 Codex 新会话中：

---

## 项目背景

我有一个 Next.js 16 独立电商网站项目，品牌名 PoolHaus，品类是 Pool & Spa Maintenance（泳池与 Spa 维护工具）。项目已基本完成，工作目录在 `E:\web\web35`。

## 技术栈

Next.js 16.3 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion + Zustand + lucide-react

## 设计系统

- 配色：深海绿 #0A4D5C + 陶土橙 #C97B5A + 暖奶油 #F4F1EC
- 字体：Cabinet Grotesk (展示) + Manrope (正文)
- 风格：Coastal Atelier — 杂志编辑感、高级水疗品牌调性

## 当前状态

- 93 个真实产品（从 5 个 Shopify 店抓取，图片全部来自 cdn.shopify.com）
- 4 个分类：pool-nets(17) / pipe-cleaning(25) / pool-covers(25) / spa-tools(26)
- $4.99 锚定商品：Floating Spa & Pool Thermometer
- 9 个政策页（7天退货、CCPA、JAMS仲裁、Prop65、WCAG 2.1 AA 等）
- 全站无社媒按钮
- `npx next build` 通过，124 个静态页面
- Dev server 可启动但用户因代理无法访问 localhost

## 需要你帮我做的事情

1. **先阅读 `HANDOFF.md`** 了解完整项目状态
2. **启动 dev server**：`npx next dev -p 3200`，确认能正常访问
3. **全站视觉检查**：浏览所有页面，确认动画、布局、配色正常
4. **修复任何发现的问题**

## 全站通用规则（死规定，必须遵循）

1. 每个网站必须有 1 个 $3.99-$6.99 低价商品，与品类相关
2. 删除所有社媒按钮，不保留任何社交媒体链接/图标
3. 产品图片与产品信息必须高度相关
4. 退货窗口 7 天（非 30 天）
5. 不编造评价/评分/ASIN/创始故事
6. 图片质量：高清、无水印、无 SVG 占位图
7. 支付方式用 SVG 图标，不用文字
8. 所有政策页地址、公司名、联系方式必须一致

## 关键文件

- 产品数据：`src/lib/data/products.ts`
- 站点配置+分类：`src/config/site.ts`
- 状态管理：`src/lib/store.ts`
- 类型定义：`src/lib/types.ts`
- 全局样式：`src/app/globals.css`
- 根布局：`src/app/layout.tsx`
- 政策布局：`src/app/policies/PolicyLayout.tsx`

## 待完成项

- [ ] 确认 dev server 可正常访问
- [ ] 全站视觉检查（首页8区段动画、Shop筛选、产品详情画廊、购物车、结账三步、登录注册、政策页）
- [ ] 修复 dev server 代理访问问题（可能需要绑定 0.0.0.0 或调整端口）
- [ ] 部署后替换所有 `[Company Address` 占位符
- [ ] 部署后替换 sitemap.ts 中的域名

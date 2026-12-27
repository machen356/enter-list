# 相亲娱乐清单 · EnterList Date Playbook

> 相亲，也可以很好玩。

一个给相亲与约会加一点好玩的娱乐清单：默认清单取自项目根目录的《娱乐清单.md》（20 项），覆盖破冰热身、城市漫游、餐桌时光、动手同乐、周末出逃、宅家慢聊 6 个场景，首页加入了马琛 × 彭景鑫的专属元素。每个提案都标好了时长、人均预算、适合阶段和「社恐友好」程度，支持打卡进度、随机抽签和自定义点子。

- 国内访问地址：`https://machen356.github.io/enter-list/`（GitHub Pages，push 到 `main` 自动部署）
- Vercel 项目：`quick-summit-k28ptla`（已连接 GitHub，push 到 `main` 自动部署）
- 当前进度：默认清单已替换为《娱乐清单.md》的 20 项，首页已加入「马琛 × 彭景鑫」专属元素
- 数据存储：纯前端 `localStorage`，无需登录、无需环境变量、无后端依赖

---

## 第 1 轮交付内容

### 视觉

- 暖纸白底色 `#FAF8F5`、深炭黑文字 `#1C1917`、咖啡色主按钮 `#7A4E32`
- 编辑部手册 / 纸质票券风格：衬线大标题、票根打孔、条形码、手写便签、圆形「不尬聊认证」印章
- 原创 SVG 主视觉插画「旧书店与咖啡角」，无外部图片依赖
- 自托管字体：Newsreader（西文衬线）、Noto Serif SC（中文衬线）、Noto Sans SC + Figtree（正文与数字）
- 完整响应式：320px 手机到 1920px 桌面；手机端弹窗为底部抽屉样式；支持 `prefers-reduced-motion`

### 功能

| 模块 | 说明 |
| --- | --- |
| 默认清单 | 20 个提案（与《娱乐清单.md》一一对应）、6 个分类；卡片展示摘要、时长、人均预算、社恐友好标签 |
| 筛选与搜索 | 分类标签、关键词搜索（标题/说明/步骤/贴士/分类）、人均预算、只看社恐友好、清空筛选、空状态 |
| 分批展示 | 默认展示 9 个，可「再翻 9 个提案」，筛选条件变化时自动回到第一批 |
| 提案详情 | 弹窗展示完整玩法步骤、防冷场小锦囊、时长/预算/场景/适合阶段/社恐友好度 |
| 打卡与打卡簿 | 卡片或详情内打卡/取消打卡；进度数字、百分比、进度条、各分类进度、动态鼓励文案；全部完成后显示「全部点亮」印章 |
| 手气抽签 | 从还没打卡的提案里随机抽取，带滚动抽签动效；可「换一个」；可直接「就它了，去打卡」；全部打卡后自动改为重温模式 |
| 自定义点子 | 添加弹窗含必填校验、字数限制、6 个分类单选；新点子会出现在对应分类最前面并计入所有统计；可在详情内二次确认删除 |
| 本地持久化 | 打卡记录与自定义点子写入 `localStorage`（key：`xq-date-playbook:v1`），刷新后保留；读取时做字段校验与清洗 |
| 重置记录 | 打卡簿右上角「重置记录」，需二次确认；取消不会丢失数据 |
| 可访问性 | 语义化标签、键盘可操作、弹窗焦点陷阱 / Esc 关闭 / 焦点归还 / 滚动锁定、`aria-pressed`、状态播报、对比度校验 |
| 部署与分享基础 | `vercel.json`、`robots.txt`、`sitemap.xml`、`site.webmanifest`、favicon、Apple Touch Icon、1200×630 分享图 `og.png`、canonical / OG / Twitter 元信息 |

### 本轮明确未做（留给后续轮次）

- 账号体系、云端同步、多设备共享清单
- 分享海报 / 邀请链接 / 双人共同打卡
- 后台内容管理或在线增删编辑精选提案
- 自定义点子的编辑与排序
- PWA 离线缓存与安装引导
- 更多清单主题（如「周年纪念」「第一次旅行」）

---

## 本地运行

环境要求：Node.js ≥ 20.19（推荐 22，见 `.nvmrc`）。

```bash
npm install
npm run dev
# 打开 http://localhost:5173
```

常用脚本：

```bash
npm run dev        # 本地开发
npm run build      # 类型检查 + 生产构建，产物在 dist/
npm run preview    # 预览生产构建，http://localhost:4173
npm run typecheck  # 仅 TypeScript 类型检查
npm run test:e2e   # Playwright 端到端测试（桌面 + 手机双端）
```

### 关于端到端测试

- 测试位于 `tests/app.spec.ts`，共 7 个场景 × 桌面 / 手机 2 个项目 = 14 条用例，覆盖：首屏与加载更多、打卡与持久化、筛选搜索、详情弹窗与键盘操作、手气抽签、自定义点子全流程、重置确认。
- `playwright.config.ts` 默认使用本机 Chrome（`channel: 'chrome'`）。若本机没有 Chrome：
  - 将 `channel` 改为 `'msedge'`；或
  - 执行 `npx playwright install chromium` 后把 `channel` 改为 `'chromium'`。
- 第 1 轮完成时：`npm run build` 通过，`npm run test:e2e` 14/14 通过。

---

## 部署到 GitHub Pages（国内访问）

仓库已配置 `.github/workflows/deploy-pages.yml`：每次 push 到 `main`，GitHub Actions 会用 `VITE_BASE=/enter-list/` 构建并发布到 GitHub Pages：

`https://machen356.github.io/enter-list/`

本地模拟 Pages 构建：

```bash
VITE_BASE=/enter-list/ npm run build
```

---

## 部署到 Vercel（最终目标：`demo.enterlist.ai`）

项目已经按 Vercel 的 Vite 项目准备好：`vercel.json` 指定了 `framework: vite`、`buildCommand: npm run build`、`outputDirectory: dist`，并为 `/assets/*` 设置长期不可变缓存。没有环境变量，也没有服务端函数。

### 方式 A：Vercel CLI（当前目录还不是 git 仓库时最直接）

```bash
npx vercel login      # 首次需要登录
npx vercel link       # 关联或新建 Vercel 项目
npx vercel --prod     # 部署到生产环境
```

### 方式 B：Git 仓库 + Vercel 控制台

1. 把本目录推送到 GitHub / GitLab；
2. 在 Vercel 控制台 **Add New → Project** 导入仓库；
3. Framework Preset 会自动识别为 **Vite**，Build Command `npm run build`，Output Directory `dist`，Node.js 版本跟随 `.nvmrc`（22）；
4. 点击 Deploy。

### 绑定 `demo.enterlist.ai`

1. 打开 Vercel 项目 → **Settings → Domains** → 添加 `demo.enterlist.ai`；
2. 到 `enterlist.ai` 的 DNS 服务商处，按 Vercel 页面提示添加解析记录（子域名通常是 `CNAME` 指向 Vercel 提供的目标，例如 `cname.vercel-dns.com`）；
3. 等待解析生效，Vercel 会自动签发 HTTPS 证书；
4. 部署完成后检查 `https://demo.enterlist.ai/robots.txt`、`/og.png`、`/favicon.svg` 是否可访问。

> 说明：当前应用只有页内锚点（`#list`、`#ledger`）导航，没有前端路由，所以 `vercel.json` 没有配置 SPA rewrite。如果后续轮次增加真实路由，再补 `rewrites` 到 `/index.html` 即可。

---

## 目录结构

```text
.
├─ public/                  # 静态资源：favicon、og.png、apple-touch-icon.png、robots、sitemap、manifest
├─ src/
│  ├─ components/           # Header / Hero / HeroIllustration / Marquee / ProgressLedger / FilterBar /
│  │                        # IdeaCard / IdeaDetailModal / DrawModal / AddIdeaModal / DrawBand /
│  │                        # ConfirmResetModal / Footer / Toast / Modal
│  ├─ config/categories.tsx # 6 个分类的名称、英文名、图标、点缀色
│  ├─ data/ideas.ts         # 20 个默认提案，来自《娱乐清单.md》（步骤、锦囊、时长、预算、标签）
│  ├─ lib/
│  │  ├─ storage.ts         # localStorage 读写与字段清洗
│  │  └─ utils.ts           # 时长/预算格式化、搜索匹配、进度文案、自定义点子工厂
│  ├─ App.tsx               # 页面状态编排：筛选、打卡、抽签、自定义、弹窗、Toast
│  ├─ types.ts              # 类型定义
│  ├─ styles.css            # 设计变量、组件样式、响应式与动效
│  └─ main.tsx              # 入口与字体引入
├─ 娱乐清单.md              # 默认清单来源（20 项）
├─ tests/app.spec.ts        # Playwright 端到端测试
├─ index.html               # SEO / OG / JSON-LD / 字体与主题色
├─ playwright.config.ts
├─ vercel.json
└─ vite.config.ts
```

---

## 第 1 轮人工验收清单

建议按下面的顺序过一遍（桌面 + 手机各看一次）：

1. **首屏与视觉**：暖纸白底色、深炭黑文字、咖啡色按钮是否符合预期；标题、票券卡、手写便签、印章是否有遮挡或错位。
2. **筛选与搜索**：切换 6 个分类；搜索「咖啡」「室内」应找到「去咖啡馆」；预算选「¥200 以上」应只剩「去游乐场」；勾选「只看社恐友好」后切到「宅家慢聊」应有 2 个提案；试试空状态与「清空筛选」。
3. **加载更多**：首页默认 9 张卡片，点一次「再翻 9 个提案」后再点「再翻 2 个提案」应能看到全部 20 个。
4. **详情弹窗**：点标题或「看玩法」，查看步骤与小锦囊；按 `Esc`、点右上角关闭、点遮罩空白处都应关闭；关闭后焦点回到触发按钮。
5. **打卡与刷新**：给任意提案打卡，顶部打卡簿数字/百分比/分类进度应更新；刷新页面后仍保留；再点一次可取消。
6. **手气抽签**：点「抽一个」或「帮我抽一个」，等滚动结束；「换一个」应换到不同提案；「就它了，去打卡」后该提案变为已打卡，打卡簿 +1；再抽时提示的未打卡数量应减少。
7. **自定义点子**：点「添个点子」，不填名称直接提交应出现红色提示；填写后提交，应自动切到对应分类并出现在第一张；刷新后仍在；进详情可删除（需二次确认）。
8. **重置记录**：点打卡簿的「重置记录」，先点「再想想」数据应保留；再点「清空记录」后全部归零，自定义点子一并清除。
9. **手机端**：390px / 360px 宽度下无横向滚动条；筛选标签可横向滑动；弹窗为底部抽屉；详情内能滚动到最底部完成打卡。

测试中如果发现任何视觉、文案、交互或内容问题，直接告诉我，我在下一轮统一修改。

---

## 设计令牌速查

| 用途 | 色值 |
| --- | --- |
| 页面底色 · 暖纸白 | `#FAF8F5` |
| 主文字 · 深炭黑 | `#1C1917` |
| 咖啡色按钮 | `#7A4E32`（悬停 `#5F3B25`） |
| 卡片底 | `#FFFDF9` |
| 浅纸色块 | `#F2EDE5` |
| 分割线 | `#E6DED4` / `#CFC4B7` |
| 印章 · 锈橙 | `#B4532A` |
| 点缀 · 暖金 | `#D9A441` |

分类点缀色：破冰热身 `#8A5A12`、城市漫游 `#45664F`、餐桌时光 `#A44A29`、动手同乐 `#4C6584`、周末出逃 `#626524`、宅家慢聊 `#864C62`。

---

## 内容与安全提示

- 清单包含居家、饮酒、户外与夜间活动，详情弹窗底部与页脚均注明：初次见面请优先选择人多的公共场所，把安全放在第一位。
- 所有「人均预算」均为编辑估算，实际以门店与城市为准。
- 数据只保存在当前浏览器，清除浏览器站点数据或更换设备后不会保留。

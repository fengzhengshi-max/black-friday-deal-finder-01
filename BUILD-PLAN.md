# BUILD-PLAN — black-friday-deal-finder-01

## 比赛
- slug `black-friday-deal-finder-01`，$250（前 20 名分），无报名费；截止 2026-11-29T00:42:00Z（北京时间 11-29 08:42）；下一盲审轮截止 2026-11-27 12:42 UTC（20:42 CST）。
- 要求：真实黑五/网一折扣静态站；每 deal 有商品、店铺、店铺链接、售价、日常价、折扣、查价时间；可按品类/店铺/折扣搜索筛选；带“是否真划算”信号；纯静态、零网络请求；桌面+手机可用。AI 评委按截图+源码提纲两两对比排名。

## 方案
- 站点名：**Deal or Dud? — Black Friday 2026 Truth Check**（原创名，不抄任何商场品牌）。
- 38 个真实 deal（2026-11-27 调研，价格来自 11 月 18–26 日各 deal 来源在店铺页的核查，每 deal 标注来源与查价日期；链接为店铺站内搜索直达该商品）。
- 5 品类：Electronics（16）、Home & Kitchen（10）、Beauty（5）、Fashion（3）、Toys & Games（4）；12 家店铺：Amazon、Best Buy、Target、Walmart、Dyson、Macy's、Kohl's、Estée Lauder、Lancôme、Sephora、Victoria's Secret、Sam's Club。
- “真划算”信号四档（按折扣% + 价格史证据）：
  - NEW LOW（新低）：≥40% 且有“历史最低/最低价”证据；
  - STRONG PRICE：25–49% 且折扣实在；
  - DECENT：10–29%，常规好价；
  - ROUTINE：<15% 或仅小幅降价，提醒先查价格史。
  每档有颜色徽章 + 一句话证据说明；详情页展开“为什么这个判断”。
- 功能：全文搜索、品类 pill、店铺下拉、最低折扣下拉、 verdict 筛选、排序（折扣%、省钱$、售价低→高、A–Z）；统计条（deal 数、店铺数、平均折扣、最大省钱）；hash 路由详情页 `#/deal/<id>`（含相似 deal）；筛选状态一眼可见（结果计数 + 已选筛选 chips，可一键清除）；页脚方法论 + 来源清单。
- 设计：暖纸底 `#f6f1e7`、墨色文字、深红主色 `#a31621`（黑五）、金色点缀、绿色新低徽章；标题 Georgia 衬线 + 正文系统无衬线（有意的字体搭配，非默认）；密排卡片网格，价格大字、省钱数字突出。

## 文件清单
- `BUILD-PLAN.md`（本文件）
- `main.ts` — 入口程序（Node 22，仅标准库）：复制 app/ + screenshots/ 到 /output（或 MAKEFUN_OUTPUT_DIR），用 vendor/makefun-frontend.ts 的 buildDossier 写 dossier.json。至少改 2 稿。
- `serve.ts` — 本地静态服务器（仅开发调试用）。
- `vendor/makefun-frontend.ts` — kit 原样复制，不动。
- `app/index.html` — 单页壳。
- `app/styles.css` — 全部样式（桌面 + 手机断点 720px）。
- `app/deals.js` — 38 条 deal 数据（ES module 导出 DEALS + SOURCES）。
- `app/app.js` — 渲染、筛选、排序、hash 路由详情页（全部亲手写）。
- `screenshots/1-deals.jpg` — 桌面列表 1280×800。
- `screenshots/2-deal.jpg` — 桌面详情 1280×800。
- `screenshots/3-deals-phone.jpg` — 手机列表 390×844。
- `screenshots/4-deal-phone.jpg` — 手机详情 390×844。
- `shots.json` — 截图清单。
- `README.md` — 仓库说明（含 make.fun 徽章模板，提交时由父代理补）。
- `LICENSE` — MIT（kit starter 自带文本）。

## 验证命令（每步都要跑）
1. `node --check` / `node main.ts` 两次运行：`MAKEFUN_OUTPUT_DIR=out1 node main.ts && MAKEFUN_OUTPUT_DIR=out2 node main.ts && diff -r out1 out2`（字节一致）。
2. 本地服务：`node serve.ts --port 8123`，curl 首页 200；检查 `app/` 无外链：grep http 仅出现在店铺 `<a href>` 与来源文字中。
3. 截图：chrome-headless-shell `--headless --screenshot --window-size=1280,800 --virtual-time-budget=5000 http://127.0.0.1:8123/` 等 4 张；ffmpeg 转 JPEG ≤256 KiB；用 `muse.read` 看图确认渲染。
4. 数据自检：node 脚本校验 38 条 deal 字段齐全（name/store/url/sale/usual/checked/verdict/evidence），折扣% 与 sale/usual 一致。
5. kit 检查：`node ../black-friday-deal-finder-01-kit/cli/makefun.mjs check --kit ../black-friday-deal-finder-01-kit --repo . --worktree`；`grade-local` 试一次（program/v1 评分器可能不在 kit 内，被拒是预期的，记录结果）。
6. 截图对照：修一稿后重截图，对比前后一致性。

## 不做的事
- 不提交、不付费、不绑钱包、不建 GitHub 仓库（父代理在用户批准后处理）。
- 不逐行照抄 starter：只看了它的结构（main.ts 复制 app/+写 dossier；serve.ts 静态服务器；shots.json 格式），代码全部自己写。
- 不联网取数：deal 数据写在 app/deals.js 里；站内零网络请求（字体/图片均本地或无）。

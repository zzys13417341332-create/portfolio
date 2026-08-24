# QINGYANG XIE — Portfolio Website

谢清扬个人 Portfolio：Social Media · Content Strategy · AI Creative · AI Workspace。
单页滚动结构：从上到下依次为 About → AI Creative Lab（含 Image / Video / Copy 详情）→ AI Workspace → Marketing Works → Visual Works → Contact。顶部导航为锚点，点击平滑滚动到对应区块，滚动时自动高亮当前区块。
标题规范：全站「中文主标题 + 英文小号辅助标题」。

## 运行

纯静态站点（HTML / CSS / JS，零依赖）：

1. 双击打开 `index.html`，或
2. 在本目录启动任意静态服务器：`python3 -m http.server 8000`
3. 部署：将整个目录上传至 GitHub Pages / Vercel / Netlify 等静态托管即可。

## 部署到 Vercel（详细步骤）

### 1. 本地初始化 Git 并提交

```bash
cd portfolio   # 站点根目录（含 index.html）
git init -b main
git add .
git commit -m "feat: init portfolio site"
```

### 2. 关联 GitHub 仓库并推送

```bash
git remote add origin https://github.com/zzys13417341332-create/portfolio.git
git push -u origin main
```

> 首次推送会弹出 GitHub 登录窗口（HTTPS + macOS 钥匙串）。如果你是用 SSH，把 remote 换成
> `git@github.com:zzys13417341332-create/portfolio.git` 即可。

### 3. 在 Vercel 导入

1. 打开 https://vercel.com 并登录（建议直接用 GitHub 账号登录）。
2. 点击 **Add New… → Project**。
3. 在 Import Git Repository 里找到 `portfolio` 仓库，点击 **Import**。
4. Framework Preset 选 **Other**（本仓库无 package.json，纯静态）。
5. Build Command / Output Directory 全部留空（Vercel 会自动识别根目录 `index.html`）。
6. 点击 **Deploy**，约 10–30 秒完成，得到 `https://portfolio-xxxx.vercel.app`。

### 4. 后续更新

```bash
git add .
git commit -m "update"
git push
```
推送后 Vercel 会自动重新部署。

### 环境变量

本网站是纯静态站点，**不需要任何环境变量**。如果以后接入表单 / 数据接口 / 第三方服务，再在
Vercel → Project → Settings → Environment Variables 中按需添加（例如 API Key），并在本地用
`.env.local` 调试。

### 常见构建/部署问题

| 现象 | 原因与处理 |
| --- | --- |
| 页面 404 | 确认仓库根目录有 `index.html`；Vercel 的 Output Directory 保持默认 `.`。 |
| 图片/字体不显示 | 确认引用是相对路径（`assets/...`），不要以 `/Users/...` 或 `file://` 开头。 |
| 提示没有检测到框架 | 正常，Framework Preset 选 **Other** 即可。 |
| 想用自定义域名 | Vercel → Project → Settings → Domains，添加域名并按提示配置 DNS。 |
| 推送被拒绝（non-fast-forward） | 远程已有提交时先 `git pull --rebase origin main` 再 `git push`，不要用 `push -f`。 |
| GitHub 首次推送要求认证 | HTTPS 走浏览器/钥匙串登录；或改用 SSH key 方式。 |

## 页面区块

| 区块 | 说明 |
| --- | --- |
| `#about` | Hero（AI 作品集标题 + 单张主视觉照片）+ Education + Experience（点击展开） |
| `#ai-lab` | AI相关作品 / AI CREATIVE LAB 三模块 |
| `#ai-image` | AI 图片纯画廊（3 图横向排列 + 简洁图注） |
| `#ai-video` | AI 视频结果（4 支抖音 AI 视频 + 抖音外链） |
| `#ai-copy` | AI 文案结果（长隆小红书已发布截图） |
| `#workspace` | AI工作台（Mockup + Creator Operations OS + OPEN WORKSPACE ↗） |
| `#works` | 营销作品（社媒 / 达人营销含 3 个真实抖音案例 / 产品营销 / 方案 + 吉隆坡快闪） |
| `#visual` | 视觉作品（Masonry Gallery + Filter + AI Label） |
| `#contact` | 联系方式 + 作品集 PDF 下载 |

## 目录

- `index.html` — 单页入口
- `css/main.css` — 设计系统（Off White / Black / Dark Gray + Yellow / Pink 点缀）
- `js/data.js` — 全部内容数据（真实素材，未编造）
- `js/ui.js` — 滚动显现、数字滚动、导航等交互
- `js/app.js` — 单页渲染与交互（拼贴 Hero、锚点导航、滚动高亮）
- `assets/` — 图片 / PDF / 视频（视频暂缺，等待补充 MP4）
- `ASSET-MAP.md` — 素材来源与待补充项清单

## 已知待补充（详见 ASSET-MAP.md）

- 人物抠图 PNG（`assets/images/hero/hero-cutout.png`，放入后自动替换拼贴主图）
- 本地 AI 视频 MP4（`assets/videos/`）
- AI 工具名 / Prompt / 部分 Brief 字段
- LinkedIn / X / GitHub 链接
- `AI参考/视觉参考` 文件夹（桌面上未找到）

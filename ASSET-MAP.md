# Asset Map — 谢清扬 Portfolio Website

建立时间：2026-08-23 · 更新：2026-08-24（单页滚动 + 结果展示 + 真实工作台版）

本文件记录网站所有素材来源、使用位置与待补充项，保证「只使用真实素材，不编造内容」。

## 1. 素材来源清单

| 来源 | 位置 | 状态 |
| --- | --- | --- |
| 作品集 PDF | `~/Desktop/彤彤文件夹/秋招11月/谢清扬作品集_compressed.pdf`（21 页） | ✅ 已使用（内容 + 图片） |
| AI 参考 / AI图片 | `~/Desktop/AI 参考/AI图片/`（3 张 jpeg） | ✅ 已使用 |
| AI 参考 / AI文案 | `~/Desktop/AI 参考/AI文案/`（4 张小红书发布截图） | ✅ 已使用 |
| AI 参考 / 个人生活照 | `~/Desktop/AI 参考/个人生活照/`（2 张 JPG + 1 张 HEIC） | ✅ 3 张均已使用（HEIC 已转 JPG） |
| AI 参考 / AI生成视频作品 | 空文件夹 | ⚠️ 无素材 → 视频占位 + 抖音链接 |
| AI 参考 / AI工作台作品 | 空文件夹 | ✅ 使用真实工作台 https://qin-gold.vercel.app/ 作为产品展示 |
| 桌面【0611】妹猪-全国巡游AI系列视频.pptx | 内嵌图片（无 MP4） | ✅ 视频 Poster 使用 PDF 第 5 页截图（妹猪全国游系列） |
| 桌面【AI参考-视觉参考】 | **未找到该文件夹** | ⚠️ 视觉参考缺失；页面视觉按用户详细规范实现 |

## 2. 网站资产目录

```
assets/
├── images/
│   ├── hero/          hero-01.jpg（主图，IMG_3255 竖构图）
│   │                  hero-02.jpg（备选，横构图）
│   │                  hero-03.jpg（IMG_7729.HEIC 转换）
│   │                  hero-cutout.png（预留：真实人物抠图 PNG，放入后自动替换）
│   ├── ai/            ai-image-01~03.jpg（AI 生成视觉）
│   │   └── copy/      copy-01~04.jpg（长隆小红书发布截图）
│   └── works/         PDF 中提取的作品（按页面重命名）
│       xhs-1~7        小红书运营（长隆，PDF P4）
│       douyin-1~4     抖音 AI 视频截图【妹猪全国游】（PDF P5）
│       tiktok-1~5     Pentavite TikTok 广告素材（PDF P6）
│       instagram-1~6  Pentavite Instagram 帖子（PDF P7）
│       campaign-1~4   写不完的快乐就在长隆（PDF P8）
│       creator-1~3    KOL/KOC 营销（PDF P9）
│       kv-1~3         电商主图（PDF P10）
│       detail-1~4     电商详情页（PDF P11）
│       ppt-1~4        销售培训 PPT（PDF P12）
│       material-1~3   达人产品资料（PDF P13）
│       pentavite-camp-1~6  口服美容 Campaign（PDF P14）
│       chimelong-rm-1~3    #写不完的快乐 RM（PDF P15）
│       kard-1~2       卡游一日店长方案（PDF P16）
│       bid-1~4        长隆小红书竞标方案（PDF P17）
│       lifespaces-1~5 LifeSpace 吉隆坡快闪（PDF P18）
│       poster-1~6     海报作品（PDF P19）
│       photo-1~5      产品摄影（PDF P20）
├── pdf/               portfolio.pdf（原作品集 PDF，Contact 区可下载）
└── videos/            （空，等待 MP4；当前使用占位 + 抖音外链）
```

## 3. AI 状态标注原则

| 标签 | 使用位置 | 依据 |
| --- | --- | --- |
| AI GENERATED | AI 图片（3 张）、AI 视频 | 用户标注为 AI 生成 |
| AI ASSISTED | AI 文案案例、达人营销 Banner | 用户说明 AI 参与创作链路 |
| AI BUILT | （预留）AI Workspace 相关 | 用户说明使用 AI/Codex 搭建 |
| HUMAN CREATED | PDF 中作品（海报/主图/详情页/摄影等） | 作品集明确为本人制作 |
| TO BE CONFIRMED | 工具不明确的作品 | 严格不猜测 |

## 4. 展示方式说明

- 全站标题规范：中文主标题 + 英文小号辅助标题（如「AI相关作品 / AI CREATIVE LAB」「AI工作台 / AI WORKSPACE」）。
- 首页 Hero：主标题「个人作品集 / AI PORTFOLIO」，只保留主视觉人物照片（轻微倾斜、编辑感），「向下探索」按钮已移除。
- AI 图片页：纯 Visual Gallery——3 张作品直接横向排列，每张下方仅「AI IMAGE 01 / MIDJOURNEY」简洁图注（按用户 V2 要求），无信息卡。
- AI LAB 模块：每个模块保留一行极简 meta（TOOL / MY ROLE / OUTPUT），视觉面积仍以作品为主。
- AI 视频：仅视频卡片（封面 / 播放按钮 / AI 标签 / 标题 / View on Douyin）。
- AI 文案：仅已发布的小红书截图。
- AI WORKSPACE：删除 CORE-02 整页与全部 Demo 假数据；结构为「达人运营 AI 工作台 + 项目简介 + 7 步流程」→「真实 Dashboard 截图（assets/images/works/workspace-dashboard.jpg，来源：桌面 AI 参考/AI工作台截图.png）」→「六个核心能力模块」+ OPEN WORKSPACE ↗。
- Creator Marketing：达人案例替换为 3 个用户指定的真实抖音案例（CREATOR CASE 01–03），因环境无法解析抖音封面，使用干净占位卡 + 点击直达真实链接，不虚构达人信息/数据。
- Product Marketing：删除 PRODUCT RESEARCH → FINAL CONTENT 流程导航与长描述，改为简短一句；数字 + 说明文字放大、间距拉开；四个作品模块内容驱动 Grid（3 图 = 3 列，4 图 = 2×2），每模块一行简短英文说明。
- 数据组件：数字 + 说明文字整体放大，说明文字保证正常阅读距离可读。
- 按用户要求，已删除所有 CONCEPT、PROMPT、AI GENERATION、SCRIPT、AI PROCESS、HUMAN EDIT、BRIEF、AI DRAFT/HUMAN REFINEMENT 等过程步骤及相关 Workspace 界面。

## 5. 明确待补充项（未编造）

- **人物抠图**：当前英雄区为单张主视觉照片（轻微倾斜 + 不规则裁切）。本环境无法执行 AI 抠图（无图像生成工具、无网络、系统 Vision 分割被沙箱拦截）。放入透明背景 PNG（命名 `assets/images/hero/hero-cutout.png`）后网站会自动替换主面板。
- **AI Video 01 封面**：已替换为 PPTX《【0611】妹猪-全国巡游AI系列视频》第 2 页标注「AI 生成场景图」的重庆首条视频素材（`assets/images/works/ai-video-01-poster.jpg`）。
- **AI 视频 MP4**：`assets/videos/` 为空 → `VIDEO TO BE ADDED` + `View on Douyin ↗`（保留 4 个真实抖音链接）。
- **抖音达人案例封面**：3 个真实抖音链接（7m9-DxHPcbY / qIzKQTihses / 5_ZQohy-ir4）因环境无网络无法自动抓取封面，页面使用 DOUYIN CASE 占位卡 + 点击直达，不虚构封面/昵称/数据。
- **LinkedIn / X / GitHub**：无真实链接 → `LINK TO BE ADDED`（Email / 电话为 PDF 中真实信息）。

### 社媒运营页图片替换记录（均为项目内已有素材）

- 小红书案例首图：`xhs-1.jpg`（黑屏，91% 暗像素）→ `xhs-5.jpg`
- TikTok / 抖音 AI 视频案例封面：`douyin-1.jpg` → `ai-video-01-poster.jpg`（妹猪 AI 场景图）
- TikTok 广告视频首图：`tiktok-1.jpg` → `tiktok-3.jpg`
- Instagram 运营首图：`instagram-1.jpg` → `instagram-2.jpg`
- 达人营销旧案例图：`creator-1~3.jpg` 不再使用（替换为用户指定的 3 个真实抖音案例）
- 达人营销案例封面：`creator-case-01~03.jpg`（来源：桌面 AI 参考/达人视频封面1~3.png），放入后自动替换占位卡。

### 本轮删除记录（2026-08-24）

- EXECUTION 案例区：删除 `campaign-1.jpg`（最左侧带 ref 标记的多文档截图）与 `campaign-2.jpg`（长隆方案 PPT 多页截图），保留 `campaign-3/4` 与 `chimelong-rm-1~3` 社交截图。
- LifeSpace：保留上方 3 张海报（lifespaces-1~3），删除下方 2 张实拍图（lifespaces-4/5，含 VISUAL WORKS 中的引用）。
- 美妆（Pentavite 口服美容）「THEIR EXPECTATIONS?」截图：本环境无法查看/OCR 图片，尚未删除，等待用户确认具体是哪一张（pentavite-camp-1~6）。

### 本轮修改记录（2026-08-24 · 第二轮）

- 摄影作品页：中文大标题「视觉作品」→「摄影作品」，英文 VISUAL WORKS 与小字、筛选按钮保留。
- 联系页：大标题「感谢观看」，删除英文副标题；联系方式仅保留 EMAIL / PHONE；删除 LINKEDIN / X / GITHUB 区块与 PDF 下载按钮。
- 长隆小红书竞标页（campaign-02）：删除最右侧 `bid-4.jpg`（多页 PPT 预览），保留 bid-1~3。
- #写不完的快乐就在长隆（campaign-01）：删除右侧整套手机截图区块（`chimelong-rm-1/2`），保留 campaign-3/4 与 chimelong-rm-3。
- CORE-03 标题下方留白区域移除，4 个分类按钮位置上移。

## 6. 真实数据核对（与作品集 PDF 一致）

- 影石 Insta360：13 位达人、20 篇 UGC、50 万+ 曝光、3 条高看后搜、100+ KOL/KOC 建联、400+ 条种草内容、500 万+ 曝光
- 字节跳动：DNU +15%、有效广告计划量 +20%、书剧测试量 3 倍、配置效率 +70%
- 蓝标传媒：40% 负面口碑转化、转化率 +10%、150+ UGC、10+ KOL、3 家营销号、进园人数 +15%、5+ AI 视频、平均互动 4,000+、小红书 15+ 图文视频、平均赞藏 5,000+
- 汤臣倍健：8 款主图、3 款详情页、5 款卖点升级、3 款新品定位、自然搜索 Top 20%、销售额 +10%、200+ 达人合作、30+ 广告脚本、1 条 200 万+ 爆款、3 条 10 万+、品牌搜索 +18%、13 位 KOL 吉隆坡、1 万+ 人次、50 万+ 社媒曝光
- 教育：华南师范大学（本科）· 香港城市大学（硕士）

## 7. 运行方式

直接双击 `index.html` 打开即可（纯静态、零依赖、单页滚动）。部署：把整个目录上传到任意静态托管（GitHub Pages / Vercel / Netlify 等）。

## 8. 动效与审美优化（GSAP + taste-skill，2026-08-24）

- 已从 GitHub 安装 skill：`~/.codex/skills/gsap-core|gsap-scrolltrigger|gsap-timeline|gsap-utils`、`~/.codex/skills/taste-skill`。
- GSAP 3.12.5（core + ScrollTrigger）已本地化到 `assets/js/vendor/`，页面离线可用。
- 动效层（`js/motion.js`）：Hero 入场时间线、滚动显现（ScrollTrigger）、Hero 图片轻微视差；遵循 `prefers-reduced-motion`。
- 审美定点修正（taste-skill）：中文标题统一粗黑体（混排衬线改为同字体斜体）、英文设计文本 em-dash 改为连字符、粉色按钮对比度达标（WCAG AA）、页脚分隔符统一。

## 9. 视觉增强（2026-08-24 · 第二轮）

- 中文字体：下载并本地化 Noto Sans SC 变量字体（`assets/fonts/NotoSansSC-VF.woff2`，约 7.6MB），通过 unicode-range 全站中文统一使用该字体（英文仍用系统字体栈），不再依赖系统中文字体。
- 动效补充：大标题遮罩式显现、kicker 滑入、作品图轻微缩放入场、视觉画廊图片滚动微视差（仅桌面端）。
- 鸢尾花元素：新增 `assets/images/iris.svg` 线稿（墨线 + 黄色花喉），用作 Hero 大底纹、AI LAB / 视觉作品 / 联系页的淡色水印。

## 10. 创意拼贴改版（2026-08-24 · 第三轮）

素材来源：桌面「AI 参考/素材」（便签 / 可爱 / 平贴 / 拼贴纸纹 + 网页参考图）。Pinterest 两个参考链接因网络被代理拦截无法访问，本次按素材目录的「纸感拼贴 / 便签 / 粉色点缀」方向实现。

- 素材资产：`assets/images/materials/paper-bg.jpg`（全局纸纹，4.5% 透明度叠加）、`note-paper.jpg`（便签纸卡）、`cute-paper.jpg`（可爱纸纹，联系页便签）、`collage-sheet.jpg`（达人营销 Banner 底纹）。
- 拼贴元素（CSS 组件）：washi 胶带、圆形贴纸、星形贴纸、便签纸卡、文件夹角标、拍立得照片卡；全部沿用现有米白 / 黑 / 粉 / 黄配色与圆角（2px）系统。
- 布局：Hero 主视觉加胶带 + 贴纸 + 拍立得（hero-02.jpg）；AI 模块、AI 图片墙、视频卡、达人卡、营销案例卡加入轻微错位旋转与胶带固定；AI 图片墙改为相纸框贴墙展示（第 2 张下移错位）。
- 动效（js/motion.js 第三轮）：Hero 贴纸时间线弹入、贴纸滚动弹入（back.out）、标题入场微旋转、纸卡滚动视差（桌面）、Hero 主视觉鼠标轻倾（桌面）；均受 prefers-reduced-motion 保护。
- 鸢尾花底纹补强：额外增加 WORKSPACE / WORKS 两处淡色水印。
- 响应式：≤900px 隐藏部分贴纸/便签与拍立得，≤600px 取消卡片旋转错位，防止移动端拥挤。

## 11. 底纹 / 文件夹标签 / 素材加强（2026-08-24 · 第四轮）

- 平贴素材底纹（已废弃）：曾从「平贴素材.png」提取墨线图案作全站底纹，用户反馈“太乱”，第五轮已替换为桌面「AI 参考/底纹」素材。
- 文件夹式标签：`folder-tab` 组件（档案夹标签：上突梯形 + 圆孔），替换原 `.tab` 角标，用在 AI 模块（MODULE 01-03）、营销作品模块（01-04）、Hero 主视觉（PORTFOLIO · 2026）；营销作品页 4 个分类导航（cat-nav）改为档案夹标签样式（底部 2px 文件导轨 + 标签圆孔）。
- 素材加强：新增 `sticker-sheet` 拼贴小卡（使用「拼贴素材.jpg」），放在达人营销页与摄影作品页；可爱纸纹用于联系页便签；便签/拼贴/平贴/纸纹 5 类素材全部实际调用。
- 首页人像修复：`hero-right` 不再依赖 `.reveal`（CSS opacity:0）显现，改由 GSAP 入场动画控制，即使动效加载失败人像也默认可见；hero-01/02/03 重新编码为 baseline JPEG（去除 progressive，规避部分 webview 解码问题）。

## 12. 底纹替换 / 页面样式参考（2026-08-24 · 第五轮）

- 底纹：改用桌面「AI 参考/底纹/底纹1.jpg」，先按 80% 透明度合成到页面底色（`assets/images/materials/diwen-80.jpg`）再作为全站背景，删除原平贴墨线底纹与纸纹浮层。
- 页面样式参考：「页面样式参考.jpg / 页面样式参考2.jpg」均为「带边框页面 + 圆形徽标 + 图文分区」结构。据此新增：全站固定细线外框（inset 12px，不挡交互）、导航品牌改为圆形徽标（黄底 + Q 字母）；图文分区沿用现有 Hero / 卡片布局，未改配色体系。
- 首页人像：只保留原 hero-01 主视觉，删除上一轮新增的 hero-02 拍立得小卡（用户明确“放之前那一张就可以不用增加”）。

## 13. 底纹参数修正（2026-08-24 · 第六轮）

- 用户反馈 80% 偏深、居中窄条尺寸不对。修正为：按 60% 透明度重新合成（`assets/images/materials/diwen-60.jpg`，192KB），改为整页背景平铺（`background-size: 100% auto; repeat-y`，铺满整个页面宽度并纵向重复），不再使用居中窄条。
- 达人营销 / 方案策划两个 `--bg-deep` 区块改为半透明（rgba 0.88），保证底纹在全页连续可见。

## 14. 去除底纹 / 黄色降荧光（2026-08-24 · 第七轮）

- 用户反馈底纹整体不好看，已直接移除：body 恢复纯 `--bg` 底色，`--bg-deep` 区块恢复不透明，删除 diwen 底纹相关 CSS 与素材文件。
- 黄色由荧光黄绿 `#E8F04E` 改为淡黄油色 `#F2E79E`（含胶带、贴纸、AI GENERATED 标签、favicon 等所有黄色派生色同步更新）。

## 15. 移除鸢尾花素材（2026-08-24 · 第八轮）

- 用户要求去掉自绘鸢尾花素材：删除全部 `iris.svg` 引用（Hero / AI LAB / 视觉作品 / 联系页 / 工作台 / 营销作品水印）与素材文件，相关渲染测试断言同步更新为“确认已移除”。

## 16. 移除带“羊”元素的拼贴素材（2026-08-24 · 第九轮）

- 用户要求删除有“羊”元素的拼贴素材：移除 `collage-sheet.jpg`（原「拼贴素材.jpg」）的全部使用（达人营销/摄影作品页的拼贴小卡 sticker-sheet、达人营销横幅 ai-assist-banner 底纹）与素材文件，动效/降级样式同步清理。

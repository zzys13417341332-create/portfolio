/* =========================================================
   QINGYANG XIE - Portfolio App
   Single-page scroll site (all sections stacked, nav = anchors)
   ========================================================= */
(function () {
  "use strict";

  var D = window.DATA;
  var app = document.getElementById("app");
  var esc = window.UI.esc;

  /* ---------- helpers ---------- */
  function aiLabel(status) {
    var s = status || "TO BE CONFIRMED";
    var cls = (D.aiStatus[s] || {}).cls || "tbc";
    return '<span class="ai-label ' + cls + '">' + esc(s) + "</span>";
  }

  function shell(inner) {
    var links = D.nav.map(function (n) {
      return '<li><a href="#' + n.anchor + '">' + n.label + "</a></li>";
    }).join("");
    var mob = D.nav.map(function (n, i) {
      return '<a href="#' + n.anchor + '"><span>' + n.label + '</span><small>0' + (i + 1) + "</small></a>";
    }).join("");
    return (
      '<header class="nav"><a class="nav-brand" href="#top"><span class="dot">Q</span>QINGYANG&nbsp;XIE</a>' +
      '<nav><ul class="nav-links">' + links + "</ul></nav>" +
      '<button class="nav-burger" id="burger" aria-label="Menu"><span></span><span></span><span></span></button></header>' +
      '<div class="mobile-menu" id="mobileMenu">' + mob + "</div>" +
      '<main id="main" class="page">' + inner + "</main>" +
      '<footer class="footer"><span class="brand">QINGYANG XIE</span>' +
      '<span class="note">SOCIAL MEDIA / CONTENT STRATEGY / AI CREATIVE / AI WORKSPACE</span>' +
      '<a class="to-top" href="#top">BACK TO TOP ↑</a></footer>'
    );
  }

  function sectionHead(kicker, title, sub, decoHtml) {
    return (
      '<div class="section-head reveal"><span class="kicker">' + esc(kicker) + "</span>" +
      '<h2 class="section-title">' + title + "</h2>" +
      (sub ? '<p class="section-sub">' + esc(sub) + "</p>" : "") +
      (decoHtml || "") + "</div>"
    );
  }

  function statBlocks(stats) {
    return stats.map(function (s) {
      return '<div class="s"><span class="v">' + esc(s.v) + '</span><span class="l">' + esc(s.l) + "</span></div>";
    }).join("");
  }

  function imgGallery(images) {
    return images.map(function (src, i) {
      return '<img loading="lazy" src="' + esc(src) + '" alt="作品图 ' + (i + 1) + '">';
    }).join("");
  }

  /* decorative collage elements (aria-hidden, no content semantics) */
  function deco(kind, cls, text) {
    if (kind === "star") {
      return '<span class="sticker-star ' + cls + '" aria-hidden="true"></span>';
    }
    if (kind === "round") {
      return '<span class="sticker-round ' + cls + '" aria-hidden="true">' + esc(text) + "</span>";
    }
    if (kind === "note") {
      return '<span class="paper-note ' + cls + '" aria-hidden="true">' + esc(text) + "</span>";
    }
    if (kind === "tape") {
      return '<span class="tape ' + cls + '" aria-hidden="true"></span>';
    }
    if (kind === "folder") {
      return '<span class="folder-tab ' + cls + '" aria-hidden="true">' + esc(text) + "</span>";
    }
    return "";
  }

  /* =========================================================
     ABOUT / HOME
     ========================================================= */
  function AboutSection() {
    var p = D.profile;
    var roleChips = p.roleLine.map(function (r) { return "<span>" + esc(r) + "</span>"; }).join("");
    var edu = p.education.map(function (e) {
      return (
        '<div class="edu-item reveal"><small>' + esc(e.degree) + "</small>" +
        "<strong>" + esc(e.schoolZh) + "</strong><em>" + esc(e.schoolEn) + " · " + esc(e.abbr) + "</em></div>"
      );
    }).join("");

    var exp = D.experience.map(function (x, i) {
      var blocks = x.items.map(function (it) {
        return '<div class="exp-block"><h4>' + esc(it.title) + "</h4><p>" + esc(it.body) + "</p></div>";
      }).join("");
      return (
        '<div class="exp-item' + (i === 0 ? " open" : "") + '" data-exp="' + i + '">' +
        '<button class="exp-head" data-exp-toggle="' + i + '"><span><div class="exp-company">' + esc(x.company) +
        '</div><div class="exp-role">' + esc(x.role) + "</div></span>" +
        '<span class="exp-indicator">+</span></button>' +
        '<div class="exp-body"><div class="exp-body-inner"><div class="exp-details">' + blocks + "</div></div></div>" +
        "</div>"
      );
    }).join("");

    return (
      '<section class="hero" id="about">' +
      '<div class="hero-left">' +
      '<div class="hero-title"><span class="line"><span>' + esc(p.heroTitleZh) + "</span></span></div>" +
      '<div class="title-en hero-title-en">' + esc(p.heroTitleEn) + "</div>" +
      '<div class="hero-role">' + roleChips + "</div>" +
      '<div class="hero-meta"><span>SCNU · CityU</span><span>Social Media / Content Strategy / AI Creative / AI Workspace</span></div>' +
      "</div>" +
      '<div class="hero-right">' +
      '<div class="hero-collage">' +
      '<div class="collage-shape collage-shape-a"></div>' +
      '<div class="collage-panel collage-main">' +
      '<img src="' + esc(p.collage.main) + '" alt="' + esc(p.collage.mainAlt) + '" fetchpriority="high">' +
      '<span class="collage-tag">' + esc(p.nameZh) + " - " + esc(p.nameEn) + "</span>" +
      "</div>" +
      deco("tape", "collage-tape", "") +
      deco("star", "hero-star", "") +
      deco("round", "hero-ai", "AI-NATIVE CREATOR") +
      deco("note", "hero-note", "CREATOR OPS · PORTFOLIO · 2026") +
      deco("folder", "hero-tab", "PORTFOLIO · 2026") +
      "</div>" +
      "</div>" +
      "</section>" +
      '<section class="section" id="experience">' +
      '<div class="container"><div class="edu-exp">' +
      '<div><div class="section-head reveal"><span class="kicker">EDUCATION</span><h2 class="section-title" style="font-size:clamp(34px,5vw,64px)">教育<br><span class="serif" style="text-transform:none">背景</span></h2></div>' + edu + "</div>" +
      '<div><div class="section-head reveal"><span class="kicker">EXPERIENCE</span><h2 class="section-title" style="font-size:clamp(34px,5vw,64px)">经历<span class="serif" style="text-transform:none">实录</span></h2>' +
      '<p class="section-sub">点击查看详细经历</p></div>' +
      '<div class="exp-list">' + exp + "</div></div>" +
      "</div></div></section>"
    );
  }

  /* =========================================================
     AI CREATIVE LAB
     ========================================================= */
  function AiLabSection() {
    var L = D.aiLab;
    var modules = [
      {
        title: "AI 图片",
        sub: L.image.title + " · " + L.image.sub,
        meta: [
          { k: "TOOL", v: "Midjourney" },
          { k: "MY ROLE", v: "Creative Direction / Editing" },
          { k: "OUTPUT", v: "AI Image" }
        ],
        media: '<img loading="lazy" src="' + L.image.cases[0].img + '" alt="AI 图片作品"><span class="ai-module-badge">' + aiLabel("AI GENERATED") + "</span>",
        cta: '<a class="go" href="#ai-image">Explore →</a>',
        num: "MODULE 01"
      },
      {
        title: "AI 视频",
        sub: L.video.title + " · " + L.video.sub,
        meta: [
          { k: "MY ROLE", v: "Concept / Script / Editing" },
          { k: "OUTPUT", v: "4 Douyin AI Videos" }
        ],
        media: '<img loading="lazy" src="' + L.video.cases[0].poster + '" alt="AI Video"><span class="ai-module-badge">' + aiLabel("AI GENERATED / AI ASSISTED") + "</span>",
        cta: '<a class="go" href="#ai-video">Explore →</a>',
        num: "MODULE 02"
      },
      {
        title: "AI 文案与脚本",
        sub: L.copy.title + " · " + L.copy.sub,
        meta: [
          { k: "MY ROLE", v: "Content Direction / Editing" },
          { k: "OUTPUT", v: "Published Posts" }
        ],
        media: '<img loading="lazy" src="' + L.copy.cases[0].images[0] + '" alt="AI Copy"><span class="ai-module-badge">' + aiLabel("AI ASSISTED") + "</span>",
        cta: '<a class="go" href="#ai-copy">Explore →</a>',
        num: "MODULE 03"
      }
    ];
    var modulesHtml = modules.map(function (m, i) {
      return (
        '<div class="ai-module reveal d' + i + '">' +
        deco("tape", "", "") +
        deco("folder", "mod-tab yellow", m.num) +
        deco("round", (i === 1 ? "pink" : "dark"), (i === 0 ? "IMG" : i === 1 ? "VIDEO" : "COPY")) +
        '<div class="ai-module-top"><span class="ai-module-num">' + m.num + "</span>" +
        '<h3 class="ai-module-title">' + m.title + '</h3><p class="ai-module-sub">' + esc(m.sub) + "</p></div>" +
        '<div class="ai-module-media">' + m.media + "</div>" +
        '<div class="ai-module-meta">' + m.meta.map(function (x) {
          return "<span><b>" + esc(x.k) + "</b> " + esc(x.v) + "</span>";
        }).join("") + "</div>" +
        '<div class="ai-module-cta"><span class="mono" style="font-size:11px;color:var(--gray-light)">RESULT</span>' + m.cta + "</div>" +
        "</div>"
      );
    }).join("");

    return (
      '<section class="section" id="ai-lab">' +
      '<div class="container">' +
      '<div class="section-head reveal"><span class="kicker">CORE - 01</span>' +
      '<h2 class="section-title">AI相关作品</h2>' +
      '<div class="title-en"><span class="accent">AI</span> CREATIVE LAB</div>' +
      deco("star", "head-star", "") +
      deco("note", "head-note", "CREATIVE · EDITORIAL · AI NATIVE") +
      "</div>" +
      '<div class="ai-modules">' + modulesHtml + "</div>" +
      "</div></section>" +
      /* detail sub-sections */
      AiImageDetailSection() +
      AiVideoDetailSection() +
      AiCopyDetailSection()
    );
  }

  function AiImageDetailSection() {
    var cases = D.aiLab.image.cases;
    var gallery = cases.map(function (c, i) {
      return '<figure class="ai-gallery-item reveal d' + (i % 3) + '">' +
        deco("tape", "", "") +
        '<img loading="lazy" src="' + esc(c.img) + '" alt="AI 图片作品 ' + (i + 1) + '">' +
        '<figcaption><span>AI IMAGE 0' + (i + 1) + '</span><i>' + esc(c.tool) + "</i></figcaption></figure>";
    }).join("");

    return (
      '<section class="section detail-sub" id="ai-image">' +
      '<div class="container">' +
      '<div class="section-head reveal"><span class="kicker">DETAIL - AI IMAGE</span>' +
      '<h2 class="section-title">AI 图片生成</h2>' +
      '<div class="title-en">AI IMAGE GENERATION</div></div>' +
      '<div class="ai-gallery">' + gallery + "</div>" +
      "</div></section>"
    );
  }

  function AiVideoDetailSection() {
    var V = D.aiLab.video;
    var grid = V.cases.map(function (c, i) {
      return (
        '<div class="video-card reveal d' + (i % 2) + '">' +
        deco("tape", "", "") +
        '<div class="video-player"><img loading="lazy" src="' + esc(c.poster) + '" alt="' + esc(c.title) + '">' +
        '<button class="play-btn" data-video-url="' + esc(c.url) + '" aria-label="Play"></button>' +
        '<span class="soon">VIDEO TO BE ADDED - <a href="' + esc(c.url) + '" target="_blank" rel="noopener" style="color:var(--yellow)">VIEW ON DOUYIN ↗</a></span></div>' +
        '<div class="video-card-body"><div class="t">' + esc(c.title) + "</div>" +
        '<div class="meta">' + aiLabel("AI GENERATED / AI ASSISTED") + "</div>" +
        '<div class="video-card-links"><a href="' + esc(c.url) + '" target="_blank" rel="noopener">View on Douyin ↗</a></div></div></div>'
      );
    }).join("");

    return (
      '<section class="section detail-sub" id="ai-video">' +
      '<div class="container">' +
      '<div class="section-head reveal"><span class="kicker">DETAIL - AI VIDEO</span>' +
      '<h2 class="section-title">AI 视频</h2>' +
      '<div class="title-en">AI VIDEO</div>' +
      '<p class="section-sub">AI Generated Short-form Content - 4 支抖音 AI 视频，点击查看原片。</p></div>' +
      '<div class="video-grid">' + grid + "</div>" +
      "</div></section>"
    );
  }

  function AiCopyDetailSection() {
    var C = D.aiLab.copy;
    var cases = C.cases.map(function (c) {
      var imgs = c.images.map(function (src, j) {
        return "<figure><img loading=\"lazy\" src=\"" + esc(src) + '" alt="发布内容 ' + (j + 1) + '"><figcaption>FINAL COPY - ' + (j + 1) + "/" + c.images.length + "</figcaption></figure>";
      }).join("");
      return (
        '<article class="copy-case reveal">' +
        '<div class="copy-case-head"><div><h3>' + esc(c.title) + '</h3><p class="brand">' + esc(c.brand) + " · " + esc(c.platform) + "</p></div>" +
        aiLabel("AI ASSISTED") + "</div>" +
        '<div class="copy-imgs" style="margin-top:20px">' + imgs + "</div>" +
        "</article>"
      );
    }).join("");

    var typeTabs = C.types.map(function (t) {
      return '<span class="mono" style="font-size:11px;letter-spacing:.14em;padding:8px 14px;border:1px solid var(--line-strong);border-radius:100px;color:var(--gray)">' + t.no + " " + t.name + "</span>";
    }).join("");

    return (
      '<section class="section detail-sub" id="ai-copy">' +
      '<div class="container">' +
      '<div class="section-head reveal"><span class="kicker">DETAIL - AI COPY</span>' +
      '<h2 class="section-title">AI 文案与脚本</h2>' +
      '<div class="title-en">AI COPY & SCRIPT</div>' +
      '<p class="section-sub">From Prompt to Publish-ready Content - 已发布的小红书图文结果。</p></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:34px">' + typeTabs + "</div>" +
      '<div class="section-head reveal" style="margin-top:70px"><span class="kicker">REAL CASE - SOCIAL COPY</span><h2 class="section-title" style="font-size:clamp(30px,4.5vw,50px)">长隆 · 小红书案例</h2></div>' +
      '<div class="copy-cases">' + cases + "</div>" +
      "</div></section>"
    );
  }

  /* =========================================================
     AI WORKSPACE
     ========================================================= */
  function WorkspaceSection() {
    var W = D.workspace;
    var features = W.features.map(function (f, i) {
      return (
        '<div class="ws-feature reveal d' + (i % 3) + '"><span class="no">' + f.no + "</span>" +
        "<h3>" + esc(f.name) + '</h3><span class="zh">' + esc(f.zh) + "</span><p>" + esc(f.desc) + "</p></div>"
      );
    }).join("");
    var mockupItems = W.product.modules.map(function (m, i) {
      return '<div class="ws-mockup-item' + (i === 0 ? " active" : "") + '">' + esc(m) + "</div>";
    }).join("");
    var mockupTags = W.product.tags.map(function (t) {
      return "<span>" + esc(t) + "</span>";
    }).join("");
    var pipelineSteps = W.pipeline.map(function (s) {
      return '<div class="step">' + esc(s) + "</div>";
    }).join("");

    return (
      /* project intro (title + desc + 7-step pipeline) - above the screenshot */
      '<section class="section" id="workspace">' +
      '<div class="container">' +
      sectionHead("PROJECT - CREATOR OPERATIONS OS", "达人运营 <span class=\"serif\" style=\"text-transform:none\">AI 工作台</span>", esc(W.description)) +
      '<div class="ws-pipeline reveal">' + pipelineSteps + "</div>" +
      "</div></section>" +
      /* real dashboard screenshot (auto-swaps when workspace-dashboard.jpg exists) */
      '<section class="section" style="padding-top:20px"><div class="container">' +
      '<div class="ws-product reveal">' +
      deco("tape", "pink", "") +
      deco("note", "ws-note", "REAL PRODUCT · AI WORKSPACE") +
      '<div class="dash-top"><div class="dash-dots"><i></i><i></i><i></i></div>' +
      '<span class="dash-url">qin-gold.vercel.app - CREATOR WORKSPACE</span>' +
      '<span class="ws-live">LIVE PRODUCT</span></div>' +
      '<div class="ws-shot" data-ws-shot="' + esc(W.product.screenshot) + '">' +
      '<div class="ws-mockup" style="min-height:340px">' +
      '<div class="ws-mockup-side"><div class="ws-mockup-logo"><i></i>CREATOR OPS</div>' + mockupItems + "</div>" +
      '<div class="ws-mockup-main"><div class="ws-mockup-head">Creator Workspace</div>' +
      '<div class="ws-mockup-grid">' + mockupTags + "</div></div>" +
      "</div></div>" +
      deco("round", "ws-live-sticker pink", "OPS OS · LIVE") +
      "</div>" +
      '<div class="reveal" style="margin-top:26px;text-align:center">' +
      '<a class="btn-link solid" href="' + esc(W.product.url) + '" target="_blank" rel="noopener">OPEN WORKSPACE ↗</a></div>' +
      "</div></section>" +
      /* six core capability modules - below the screenshot */
      '<section class="section" style="padding-top:30px"><div class="container">' +
      sectionHead("AI WORKSPACE FEATURES", "六个核心 <span class=\"accent\">能力模块</span>", "从达人数据库到 AI 内容生成，覆盖达人运营的完整链路。", deco("star", "head-star pink", "")) +
      '<div class="ws-features">' + features + "</div>" +
      "</div></section>"
    );
  }

  /* =========================================================
     MARKETING WORKS
     ========================================================= */
  function WorksSection() {
    var M = D.marketing;
    var catNav = M.categories.map(function (c) {
      return '<a href="#cat-' + c.no + '">' + c.no + " - " + c.name + "</a>";
    }).join("");

    var socialCases = M.social.map(function (c, i) {
      return (
        '<article class="case-card reveal d' + (i % 2) + '">' +
        '<div class="case-card-media"><img loading="lazy" src="' + esc(c.images[0]) + '" alt="' + esc(c.title) + '"></div>' +
        '<div class="case-card-body"><span class="case-brand">' + esc(c.brand) + "</span>" +
        '<h3 class="case-title">' + esc(c.title) + "</h3>" +
        '<p class="case-desc">' + esc(c.desc) + "</p>" +
        '<div class="case-stats">' + statBlocks(c.stats) + "</div>" +
        '<div class="case-tags">' + c.tags.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</div>" +
        "</div></article>"
      );
    }).join("");

    var creatorCases = M.creator.cases.map(function (c, i) {
      return (
        '<a class="creator-case reveal d' + (i % 3) + '" href="' + esc(c.url) + '" target="_blank" rel="noopener">' +
        '<div class="creator-case-cover">' +
        '<span class="creator-case-no">' + esc(c.label) + "</span>" +
        '<img class="creator-case-probe" data-creator-cover="assets/images/works/creator-case-0' + (i + 1) + '.jpg" alt="" src="">' +
        '<span class="creator-case-play">▶</span></div>' +
        '<div class="creator-case-body">' +
        '<span class="creator-case-title">' + esc(c.label) + "</span>" +
        '<span class="creator-case-meta">' + esc(c.platform) + " · ↗ View Case</span>" +
        "</div></a>"
      );
    }).join("");

    var productModules = M.product.modules.map(function (m, i) {
      return (
        '<div class="work-module grid-' + m.images.length + " " + m.ratio + ' reveal d' + (i % 2) + '"><div class="work-module-head">' +
        deco("folder", "mod-tab", m.no) +
        '<span class="no">' + m.no + "</span><h3>" + esc(m.name) + '</h3><span class="zh">' + esc(m.zh) + "</span></div>" +
        '<div class="imgs">' + imgGallery(m.images) + "</div>" +
        '<div class="work-module-caption">' + esc(m.caption) + "</div></div>"
      );
    }).join("");

    var campaignCases = M.campaign.map(function (c, i) {
      var steps = c.structure.map(function (s) {
        return '<div class="campaign-step reveal"><span class="s">' + esc(s.step) + '</span><span class="d">' + esc(s.desc) + "</span></div>";
      }).join("");
      var imgs = c.images.map(function (src) {
        return '<img loading="lazy" src="' + esc(src) + '" alt="' + esc(c.title) + '">';
      }).join("");
      return (
        '<article class="campaign-case reveal">' +
        '<div class="case-card-head" style="display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap">' +
        '<div><span class="case-brand">CASE 0' + (i + 1) + " · " + esc(c.subtitle) + "</span>" +
        '<h3 class="case-title" style="font-size:clamp(22px,3.5vw,38px);margin-top:6px">' + esc(c.title) + "</h3></div>" +
        '<div class="case-stats">' + statBlocks(c.stats) + "</div></div>" +
        '<div class="campaign-steps">' + steps + "</div>" +
        '<div class="case-gallery campaign-gallery" style="margin-top:26px">' + imgs + "</div>" +
        "</article>"
      );
    }).join("");

    var lifeImgs = M.lifespaces.images.map(function (src) {
      return '<img loading="lazy" src="' + esc(src) + '" alt="LifeSpace 吉隆坡快闪">';
    }).join("");

    return (
      '<section class="section works-head" style="padding-bottom:0" id="works">' +
      '<div class="container">' +
      '<div class="section-head reveal"><span class="kicker">CORE - 03</span>' +
      '<h2 class="section-title">营销作品</h2>' +
      '<div class="title-en">MARKETING WORKS</div>' +
      '<p class="section-sub">营销作品 - Marketing thinking behind the content.</p>' +
      deco("star", "head-star", "") +
      deco("note", "head-note", "FOUR CATEGORIES · REAL CASES") +
      "</div>" +
      "</div></section>" +
      '<div class="container"><div class="cat-nav">' + catNav + "</div></div>" +

      '<section class="section" id="cat-01"><div class="container">' +
      sectionHead("01 - SOCIAL MEDIA", "社媒运营", "小红书 · 抖音 · TikTok · Instagram - 平台化内容运营与数据结果。") +
      '<div class="case-grid">' + socialCases + "</div>" +
      "</div></section>" +

      '<section class="section alt-bg" id="cat-02"><div class="container">' +
      sectionHead("02 - CREATOR MARKETING", "达人营销", "从 Discovery 到 Analyze 的完整达人运营链路。") +
      '<div class="flow-strip reveal" style="margin-bottom:40px">' +
      M.creator.flow.map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("") + "</div>" +
      '<div class="creator-grid">' +
      '<div class="reveal"><span class="kicker">HERO - ' + esc(M.creator.heroLabel) + "</span>" +
      '<div style="font-size:clamp(80px,12vw,160px);font-weight:800;letter-spacing:-.03em;line-height:1">' +
      '<span data-count="200">0</span><span style="color:var(--pink)">+</span></div>' +
      '<p class="serif" style="color:var(--gray);font-size:18px">' + esc(M.creator.heroLabel) + "</p></div>" +
      '<div class="reveal d1"><div class="case-card" style="border:none;box-shadow:none;background:transparent">' +
      '<div class="case-card-body"><span class="case-brand">' + esc(M.creator.case.brand) + "</span>" +
      '<h3 class="case-title">' + esc(M.creator.case.title) + "</h3>" +
      '<p class="case-desc">' + esc(M.creator.case.desc) + "</p>" +
      '<div class="case-stats">' + statBlocks(M.creator.case.stats) + "</div>" +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px">' + aiLabel("AI ASSISTED") + "</div></div></div>" +
      '<div class="creator-cases" style="margin-top:22px">' + creatorCases + "</div>" +
      '<div class="ai-assist-banner"><p>“' + esc(M.creator.case.linkText) + '”</p>' +
      '<a href="#workspace">SEE AI WORKSPACE →</a></div></div></div>' +
      "</div></section>" +

      '<section class="section" id="cat-03"><div class="container">' +
      sectionHead("03 - PRODUCT MARKETING", "产品营销", "从产品研究、卖点提炼到最终内容落地。") +
      '<div class="case-card reveal" style="margin-bottom:34px"><div class="case-card-body">' +
      '<span class="case-brand">' + esc(M.product.case.brand) + "</span>" +
      '<h3 class="case-title">' + esc(M.product.case.title) + "</h3>" +
      '<p class="case-desc">' + esc(M.product.case.desc) + "</p>" +
      '<div class="case-stats" style="flex-wrap:wrap;gap:28px">' + statBlocks(M.product.case.stats) + "</div></div></div>" +
      '<div class="work-modules">' + productModules + "</div>" +
      "</div></section>" +

      '<section class="section alt-bg" id="cat-04"><div class="container">' +
      sectionHead("04 - CAMPAIGN STRATEGY", "方案策划", "最有策略价值的项目：完整 Case Study 结构。") +
      '<div style="display:grid;gap:26px">' + campaignCases + "</div>" +
      '<div class="section-head reveal" style="margin-top:70px"><span class="kicker">BONUS - OFFLINE EVENT</span>' +
      '<h2 class="section-title" style="font-size:clamp(28px,4vw,46px)">' + esc(M.lifespaces.title) + "</h2>" +
      '<p class="section-sub">' + esc(M.lifespaces.desc) + "</p></div>" +
      '<div class="case-card reveal"><div class="case-card-body"><div class="case-stats" style="flex-wrap:wrap;gap:28px">' +
      statBlocks(M.lifespaces.stats) + "</div></div>" +
      '<div class="case-gallery campaign-gallery">' + lifeImgs + "</div></div>" +
      "</div></section>"
    );
  }

  /* =========================================================
     VISUAL WORKS
     ========================================================= */
  function VisualSection() {
    var V = D.visual;
    var filters = V.filters.map(function (f, i) {
      return '<button class="filter-btn' + (f === "PHOTOGRAPHY" ? " active" : "") + '" data-filter="' + esc(f) + '">' + esc(f) + "</button>";
    }).join("");
    var tiles = V.items.map(function (it, i) {
      var hidden = it.type !== "PHOTOGRAPHY" ? ' style="display:none"' : "";
      return (
        '<figure class="tile reveal d' + (i % 3) + '" data-type="' + esc(it.type) + '"' + hidden + ">" +
        '<img loading="lazy" src="' + esc(it.img) + '" alt="' + esc(it.title) + '">' +
        '<figcaption class="tile-info"><span class="ty">' + esc(it.type) + '</span><span class="t">' + esc(it.title) + '</span>' +
        '<span class="ai">' + aiLabel(it.ai) + "</span></figcaption></figure>"
      );
    }).join("");

    return (
      '<section class="section" id="visual">' +
      '<div class="container">' +
      '<div class="section-head reveal"><span class="kicker">CORE - 04</span>' +
      '<h2 class="section-title">摄影作品</h2>' +
      '<div class="title-en">VISUAL WORKS</div>' +
      "<p class=\"section-sub\">" + esc(V.subtitle) + "</p>" +
      deco("star", "head-star", "") +
      deco("note", "head-note", "PHOTOGRAPHY GALLERY") +
      "</div>" +
      '<div class="gallery-filter">' + filters + "</div>" +
      '<div class="masonry" id="masonry">' + tiles + "</div>" +
      "</div></section>"
    );
  }

  /* =========================================================
     CONTACT
     ========================================================= */
  function ContactSection() {
    var c = D.contact;
    var p = D.profile;
    var links = [
      { k: "EMAIL", v: p.contact.email, href: "mailto:" + p.contact.email },
      { k: "PHONE", v: p.contact.phone, href: "tel:" + p.contact.phone }
    ].map(function (l) {
      var inner = '<span class="k">' + l.k + '</span><span class="v">' + esc(l.v) + "</span>";
      return l.href ? '<a href="' + l.href + '">' + inner + "</a>" : "<div>" + inner + "</div>";
    }).join("");
    var roles = c.roles.map(function (r) { return "<span>" + esc(r) + "</span>"; }).join("");

    return (
      '<section class="contact-hero" id="contact"><span class="kicker reveal">CONTACT</span>' +
      '<h1 class="contact-title reveal d1">' + esc(c.headlineZh) + "</h1>" +
      deco("round", "contact-thanks", "THANKS!") +
      deco("note", "contact-note cute", "EMAIL · PHONE · 回复快") +
      '<div class="contact-roles reveal d2">' + roles + "</div>" +
      '<div class="contact-links reveal d3">' + links + "</div>" +
      "</section>"
    );
  }

  /* =========================================================
     RENDER + INTERACTIONS
     ========================================================= */
  function render() {
    app.innerHTML = shell(
      AboutSection() +
      AiLabSection() +
      WorkspaceSection() +
      WorksSection() +
      VisualSection() +
      ContactSection()
    );
    window.scrollTo(0, 0);
    window.UI.initNavState();
    window.UI.initBurger();
    window.UI.initReveal();
    window.UI.initCountUp();
    probeCutout();
    probeCreatorCovers();
    probeWorkspaceShot();
    bindExp();
    bindVideoLinks();
    bindGalleryFilter();
    bindNavSpy();
    bindCatSpy();
    /* deep link on load */
    if (location.hash.length > 1) {
      setTimeout(function () {
        var el = document.getElementById(location.hash.slice(1));
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 80);
    }
  }

  function bindExp() {
    document.querySelectorAll("[data-exp-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = document.querySelector('.exp-item[data-exp="' + btn.getAttribute("data-exp-toggle") + '"]');
        var wasOpen = item.classList.contains("open");
        document.querySelectorAll(".exp-item.open").forEach(function (el) { el.classList.remove("open"); });
        if (!wasOpen) item.classList.add("open");
      });
    });
  }

  /* if the user drops a real transparent cutout, use it automatically */
  function probeCutout() {
    if (typeof Image === "undefined") return;
    var src = D.profile.collage.cutout;
    if (!src) return;
    var probe = new Image();
    probe.onload = function () {
      if (probe.naturalWidth > 0) {
        var img = document.querySelector(".collage-main img");
        if (img) img.src = src;
      }
    };
    probe.src = src;
  }

  /* if the user drops real douyin covers, show them automatically */
  function probeCreatorCovers() {
    if (typeof Image === "undefined") return;
    document.querySelectorAll("[data-creator-cover]").forEach(function (img) {
      var probe = new Image();
      probe.onload = function () {
        if (probe.naturalWidth > 0) {
          img.src = img.getAttribute("data-creator-cover");
          img.classList.add("shown");
        }
      };
      probe.src = img.getAttribute("data-creator-cover");
    });
  }

  /* if the real dashboard screenshot exists, replace the fallback mockup */
  function probeWorkspaceShot() {
    if (typeof Image === "undefined") return;
    var el = document.querySelector("[data-ws-shot]");
    if (!el) return;
    var src = el.getAttribute("data-ws-shot");
    var probe = new Image();
    probe.onload = function () {
      if (probe.naturalWidth > 0) {
        el.innerHTML = '<img class="ws-shot-img" src="' + src + '" alt="AI 工作台 Dashboard 截图">';
      }
    };
    probe.src = src;
  }

  function bindVideoLinks() {
    document.querySelectorAll("[data-video-url]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.open(btn.getAttribute("data-video-url"), "_blank", "noopener");
      });
    });
  }

  function bindGalleryFilter() {
    document.querySelectorAll("[data-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var f = btn.getAttribute("data-filter");
        document.querySelectorAll("[data-filter]").forEach(function (b) { b.classList.toggle("active", b === btn); });
        document.querySelectorAll(".tile").forEach(function (t) {
          var show = f === "ALL" || t.getAttribute("data-type") === f;
          t.style.display = show ? "" : "none";
        });
      });
    });
  }

  /* top-level nav scroll-spy */
  function bindNavSpy() {
    if (!("IntersectionObserver" in window)) return;
    var ids = ["about", "ai-lab", "workspace", "works", "visual", "contact"];
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          document.querySelectorAll(".nav-links a, .mobile-menu a").forEach(function (a) {
            a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    ids.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  /* works category scroll-spy */
  function bindCatSpy() {
    if (!("IntersectionObserver" in window)) return;
    var ids = ["cat-01", "cat-02", "cat-03", "cat-04"];
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          document.querySelectorAll(".cat-nav a").forEach(function (a) {
            a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id);
          });
        }
      });
    }, { rootMargin: "-20% 0px -65% 0px" });
    ids.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();

/* Renders the portfolio from content/content.js (+ fr.js / ar.js overlays).
   Routes:  #/                 home
            #/<section>        home, scrolled to a section (work, journey, skills, contact)
            #/<folder>         one folder
            #/<folder>/<item>  one item
   Language: ?lang=fr or ?lang=ar in the URL, or the EN/FR/AR switch (remembered). */
(function () {
  "use strict";
  var BASE = window.PORTFOLIO;
  var I18N = window.PORTFOLIO_I18N || {};
  // Preview pane of the local editor (admin/): show its unsaved draft. Does nothing anywhere else.
  try {
    var DRAFT = window.parent !== window && window.parent.__PORTFOLIO_DRAFT;
    if (DRAFT) { BASE = DRAFT.base; I18N = DRAFT.i18n; }
  } catch (e) {}
  var LANGS = ["en", "fr", "ar"];
  var LKEY = "yh-lang";
  var app = document.getElementById("app");
  var SECTIONS = ["work", "journey", "skills", "contact"];

  /* ---------- language ---------- */
  function pickLang() {
    var q = (location.search.match(/[?&]lang=(en|fr|ar)/) || [])[1];
    var saved = null;
    try { saved = localStorage.getItem(LKEY); } catch (e) {}
    return q || (LANGS.indexOf(saved) >= 0 ? saved : "en");
  }
  var lang = pickLang();

  function merge(a, b) {
    if (b === undefined) return a;
    if (Array.isArray(b) || typeof b !== "object" || b === null) return b;
    var out = Object.assign({}, a);
    Object.keys(b).forEach(function (k) { out[k] = merge(a ? a[k] : undefined, b[k]); });
    return out;
  }

  function build(l) {
    var o = I18N[l] || {};
    var P = {
      person: merge(BASE.person, o.person),
      ui: merge(BASE.ui, o.ui),
      home: merge(BASE.home, o.home),
      folders: []
    };
    (BASE.folders || []).forEach(function (f) {
      if (f.hidden) return;
      var fo = (o.folders || {})[f.id] || {};
      var folder = Object.assign({}, f, fo, { items: [] });
      (f.items || []).forEach(function (it) {
        if (it.hidden) return;
        var t = (o.items || {})[it.id] || {};
        var item = Object.assign({}, it);
        ["title", "kind", "date", "context", "badge", "summary", "role", "facts", "body"].forEach(function (k) {
          if (t[k] !== undefined) item[k] = t[k];
        });
        if (t.captions && it.media) item.media = it.media.map(function (m, i) { return Object.assign({}, m, t.captions[i] ? { caption: t.captions[i] } : {}); });
        if (t.links && it.links) item.links = it.links.map(function (x, i) { return Object.assign({}, x, t.links[i] ? { label: t.links[i] } : {}); });
        if (t.proofs && it.proofs) item.proofs = it.proofs.map(function (x, i) { return Object.assign({}, x, t.proofs[i] ? { label: t.proofs[i] } : {}); });
        folder.items.push(item);
      });
      P.folders.push(folder);
    });
    return P;
  }
  var P = build(lang);

  /* ---------- helpers ---------- */
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  };
  var ext = function (url) { return /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : ""; };
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var countLabel = function (n) { return n + " " + (n === 1 ? P.ui.item : P.ui.items); };
  var findFolder = function (id) { return P.folders.filter(function (f) { return f.id === id; })[0]; };

  var ICONS = {
    chip: '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5M22 9v6"/>',
    pen: '<path d="M12 19l7-7 3 3-7 7z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18z"/><circle cx="11" cy="11" r="2"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
    fist: '<circle cx="12" cy="15" r="6"/><path d="M8.5 10.5L6 3h4l2 4 2-4h4l-2.5 7.5"/><path d="M12 12.5v5M10 14l2-1.5"/>',
    code: '<path d="M8 9l-3 3 3 3M16 9l3 3-3 3M14 5l-4 14"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-6 6a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l6-6a4 4 0 0 0 5.4-5.4l-2.3 2.3-2-2z"/>',
    phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    download: '<path d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 6 10-6"/>'
  };
  var icon = function (name, size) {
    return '<svg width="' + (size || 20) + '" height="' + (size || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
  };

  function previews(f) {
    var imgs = [];
    var add = function (s) { if (s && imgs.indexOf(s) < 0) imgs.push(s); };
    f.items.forEach(function (it) { add(it.cover); });
    f.items.forEach(function (it) {
      (it.media || []).forEach(function (m) { if (m.type === "image") add(m.src); });
      (it.proofs || []).forEach(function (p) { add(p.image); });
    });
    return imgs;
  }
  function coverOf(it) {
    if (it.cover) return it.cover;
    var m = (it.media || []).filter(function (x) { return x.type === "image"; })[0];
    if (m) return m.src;
    return it.proofs && it.proofs[0] ? it.proofs[0].image : null;
  }

  /* ---------- static chrome (nav, footer) ---------- */
  function chrome() {
    var u = P.ui;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.getElementById("brandName").textContent = P.person.name;
    var nav = document.getElementById("navlinks");
    nav.innerHTML =
      '<a href="#/work">' + esc(u.nav.work) + "</a>" +
      '<a href="#/journey">' + esc(u.nav.journey) + "</a>" +
      '<a href="#/skills">' + esc(u.nav.skills) + "</a>" +
      '<a href="#/contact">' + esc(u.nav.contact) + "</a>" +
      '<span class="lang" role="group" aria-label="Language">' +
      LANGS.map(function (l) {
        var label = { en: "EN", fr: "FR", ar: "ع" }[l];
        return '<button type="button" data-lang="' + l + '" class="' + (l === lang ? "on" : "") + '" aria-pressed="' + (l === lang) + '">' + label + "</button>";
      }).join("") + "</span>";
    var cv = document.getElementById("navCv");
    cv.innerHTML = esc(u.nav.cv) + icon("download", 15);
    cv.href = P.person.cv;
    document.getElementById("footName").textContent = P.person.name + " · " + (P.person.location || "");
    document.getElementById("footNote").textContent = "© " + new Date().getFullYear() + " · " + u.footer;
  }

  /* ---------- home ---------- */
  /* Work categories as a fanned row of overlapping image cards, with speech-bubble labels */
  var TILT = [-7, 4, -3, 3, -4, 6, -5, 5];
  function deckCard(f, i, all) {
    var img = f.cover || previews(f)[0];
    var n = all.length, d = i - (n - 1) / 2;
    var style = "--r:" + TILT[i % TILT.length] + "deg;--y:" + Math.round(Math.abs(d) * 7 + (i % 2 ? -8 : 6)) + "px;--z:" + (i + 1);
    var keep = i === 0 || i === n - 1;
    var h = '<a class="card" style="' + style + '" href="#/' + esc(f.id) + '" aria-label="' + esc(P.ui.open + " " + f.title + ", " + countLabel(f.items.length)) + '">';
    h += '<span class="c-bubble' + (keep ? " keep" : "") + (i === n - 1 ? " alt" : "") + '" aria-hidden="true"><bdi>' + esc(f.title) + "</bdi></span>";
    h += '<span class="c-img">' + (img ? '<img src="' + esc(img) + '" alt="" loading="lazy">' : '<span class="c-fallback">' + icon(f.icon || "chip", 40) + "</span>") + "</span>";
    h += '<span class="c-label"><span class="c-ic">' + icon(f.icon || "chip", 14) + '</span><bdi class="c-title">' + esc(f.title) + '</bdi><bdi class="c-n">' + esc(String(f.items.length)) + "</bdi></span>";
    h += "</a>";
    return h;
  }
  /* Secondary categories (tier 2, 3…): a smaller row under the deck, less important ones smaller still */
  function sideCard(f) {
    var img = f.cover || previews(f)[0];
    var h = '<a class="side-card t' + (f.tier || 2) + '" href="#/' + esc(f.id) + '" aria-label="' + esc(P.ui.open + " " + f.title + ", " + countLabel(f.items.length)) + '">';
    h += '<span class="s-img">' + (img ? '<img src="' + esc(img) + '" alt="" loading="lazy">' : icon(f.icon || "chip", 22)) + "</span>";
    h += '<span class="s-txt"><bdi class="s-title">' + esc(f.title) + '</bdi><span class="s-note">' + esc(f.note || "") + " · " + esc(countLabel(f.items.length)) + "</span></span>";
    h += '<span class="s-go">' + icon("arrow", 15) + "</span></a>";
    return h;
  }
  var tierOf = function (f) { return f.tier || 1; };
  function folderRows() {
    var main = P.folders.filter(function (f) { return tierOf(f) <= 1; });
    var side = P.folders.filter(function (f) { return tierOf(f) > 1; }).sort(function (a, b) { return tierOf(a) - tierOf(b); });
    var h = '<div class="deck reveal" id="folders">' + main.map(deckCard).join("") + "</div>";
    if (side.length) h += '<div class="side reveal"><span class="side-title">' + esc(P.ui.sideTitle || "") + '</span><div class="side-row">' + side.map(sideCard).join("") + "</div></div>";
    return h;
  }

  function home() {
    var p = P.person, u = P.ui, H = P.home;
    document.title = p.name + " — Portfolio";
    var h = "";
    // hero
    h += '<section class="hero" id="top"><div class="container hero-grid"><div class="hero-load">';
    h += '<span class="badge-live"><span class="dot"></span>' + esc(p.status) + "</span>";
    h += "<h1>" + esc(p.name) + "</h1>";
    h += '<p class="role">' + esc(p.role) + " <b>@ " + esc(p.school) + "</b></p>";
    h += '<p class="lead">' + esc(p.intro) + "</p>";
    h += '<div class="hero-cta"><a class="btn btn-primary" href="' + esc(p.cv) + '" download>' + esc(u.heroCv) + icon("download", 16) + "</a>";
    h += '<a class="btn btn-ghost" href="#/contact">' + esc(u.heroContact) + icon("arrow", 16) + "</a></div>";
    h += '<div class="hero-stats">' + H.stats.map(function (s) { return '<div class="hstat"><div class="n"><span class="grad-text">' + esc(s.n) + '</span></div><div class="l">' + esc(s.l) + "</div></div>"; }).join("") + "</div>";
    h += "</div>";
    h += '<div class="portrait-wrap"><div class="portrait"><div class="ring"></div><img src="' + esc(p.photo) + '" alt="' + esc(p.name) + '"></div>';
    H.floatCards.forEach(function (c, i) {
      h += '<div class="float-card fc' + (i + 1) + '"><span class="fi">' + icon(i ? "tool" : "chip", 18) + '</span><div><div class="ft">' + esc(c.t) + '</div><div class="fs">' + esc(c.s) + "</div></div></div>";
    });
    h += "</div></div></section>";
    // marquee
    var mq = H.marquee.map(function (m) { return '<span class="marquee-item"><b>' + esc(m) + '</b></span><span class="marquee-item">·</span>'; }).join("");
    h += '<div class="marquee" aria-hidden="true"><div class="marquee-track">' + mq + mq + "</div></div>";
    // about
    h += '<section id="about"><div class="container"><div class="reveal"><span class="eyebrow">' + esc(H.about.eyebrow) + '</span><h2 class="s-title">' + esc(H.about.title) + '</h2><p class="s-lead">' + esc(H.about.lead) + "</p></div>";
    h += '<div class="pillars">' + H.about.pillars.map(function (x, i) { return '<div class="pillar reveal"><span class="pi">' + icon(["chip", "tool", "arrow"][i], 22) + "</span><h3>" + esc(x.h) + "</h3><p>" + esc(x.p) + "</p></div>"; }).join("") + "</div></div></section>";
    // folders
    h += '<section id="work" class="work"><div class="container"><div class="reveal center"><span class="eyebrow">' + esc(u.foldersEyebrow) + '</span><h2 class="s-title">' + esc(u.foldersTitle) + '</h2><p class="s-lead">' + esc(u.foldersLead) + "</p></div>";
    h += folderRows() + "</div></section>";
    // journey: round photos joined by a winding line that draws itself as you scroll
    var baseSteps = (BASE.home && BASE.home.journey && BASE.home.journey.steps) || [];
    h += '<section id="journey"><div class="container"><div class="reveal center"><span class="eyebrow">' + esc(H.journey.eyebrow) + '</span><h2 class="s-title">' + esc(H.journey.title) + '</h2><p class="s-lead">' + esc(H.journey.lead) + "</p></div>";
    h += '<div class="tl" id="tl"><svg class="tl-path" aria-hidden="true"><path class="tl-track"/><path class="tl-draw"/></svg>';
    H.journey.steps.forEach(function (s, i) {
      var b = baseSteps[i] || {};
      var img = b.img || s.img, ic = b.icon || s.icon;
      var link = b.link || s.link;
      var tag = link ? "a" : "div";
      h += "<" + tag + ' class="tl-step ' + (i % 2 ? "r" : "l") + (s.now ? " now" : "") + '"' + (link ? ' href="' + esc(link) + '"' + ext(link) : "") + ">";
      h += '<div class="tl-media"><span class="tl-deco d' + (i % 2) + '" aria-hidden="true"></span>';
      h += '<span class="tl-photo">' + (img ? '<img src="' + esc(img) + '" alt="" loading="lazy">' : '<span class="tl-ic">' + icon(ic || "chip", 56) + "</span>") + "</span>";
      if (s.word) h += wordRing(s.word, i);
      h += "</div>";
      h += '<div class="tl-text"><div class="tl-year"><bdi>' + esc(s.tag) + "</bdi></div><h4>" + esc(s.h) + "</h4><p>" + esc(s.p) + "</p>";
      if (link) h += '<span class="tl-more">' + esc(P.ui.viewProject) + " " + icon("arrow", 15) + "</span>";
      h += "</div></" + tag + ">";
    });
    h += "</div></div></section>";
    // skills
    h += '<section id="skills"><div class="container"><div class="reveal"><span class="eyebrow">' + esc(H.skills.eyebrow) + '</span><h2 class="s-title">' + esc(H.skills.title) + '</h2><p class="s-lead">' + esc(H.skills.lead) + "</p></div>";
    h += '<div class="skills-grid">' + H.skills.groups.map(function (g) {
      return '<div class="skill-cat reveal"><div class="sc-head"><span class="sc-ic">' + icon(g.icon, 20) + "</span><h4>" + esc(g.h) + '</h4></div><div class="chips">' + g.chips.map(function (c) { return '<span class="chip">' + esc(c) + "</span>"; }).join("") + "</div></div>";
    }).join("") + "</div></div></section>";
    // numbers
    h += '<section id="numbers"><div class="container"><div class="reveal"><span class="eyebrow">' + esc(H.numbers.eyebrow) + '</span><h2 class="s-title">' + esc(H.numbers.title) + "</h2></div>";
    h += '<div class="ach-grid">' + H.numbers.items.map(function (x) {
      return '<div class="ach reveal"><div class="big">' + esc(x.big) + (x.small ? "<small>" + esc(x.small) + "</small>" : "") + '</div><div class="lbl">' + esc(x.l) + '</div><div class="sub">' + esc(x.s) + "</div></div>";
    }).join("") + "</div></div></section>";
    // contact
    h += '<section id="contact"><div class="container"><div class="contact-card reveal"><div class="glow"></div><h2>' + esc(H.contact.title) + "</h2><p>" + esc(H.contact.lead) + '</p><div class="contact-links">';
    h += '<a class="clink" href="mailto:' + esc(p.email) + '">' + icon("mail", 18) + esc(p.email) + "</a>";
    h += '<a class="clink" href="' + esc(p.linkedin) + '"' + ext(p.linkedin) + ">LinkedIn</a>";
    h += '<a class="clink" href="' + esc(p.github) + '"' + ext(p.github) + ">GitHub</a>";
    h += '<a class="clink" href="' + esc(p.cv) + '" download>' + icon("download", 18) + esc(u.heroCv) + "</a>";
    h += "</div></div></div></section>";
    return h;
  }

  /* ---------- one folder ---------- */
  function folderView(f) {
    var u = P.ui;
    document.title = f.title + " — " + P.person.name;
    var idx = P.folders.indexOf(f);
    var h = '<section class="view"><div class="container">';
    h += '<nav class="crumbs"><a href="#/work">' + esc(u.allFolders) + '</a><span class="sep">/</span><span>' + esc(f.title) + "</span></nav>";
    h += '<div class="view-head reveal"><span class="vh-chip">' + icon(f.icon || "chip", 26) + '</span><div><span class="eyebrow">' + pad(idx + 1) + " · " + esc(countLabel(f.items.length)) + "</span><h1>" + esc(f.title) + "</h1><p>" + esc(f.note || "") + "</p></div></div>";
    h += '<div class="work-grid">';
    f.items.forEach(function (it) {
      var img = coverOf(it);
      h += '<a class="work-card reveal" href="#/' + esc(f.id) + "/" + esc(it.id) + '">';
      h += img ? '<img src="' + esc(img) + '" alt="" loading="lazy">' : '<span class="wc-fallback">' + icon(f.icon || "chip", 40) + "</span>";
      if (it.badge) h += '<span class="wc-badge">' + esc(it.badge) + "</span>";
      h += '<span class="wc-overlay">';
      if (it.kind) h += '<span class="wc-kind">' + esc(it.kind) + "</span>";
      h += '<span class="wc-name">' + esc(it.title) + "</span>";
      var when = [it.date, it.context].filter(Boolean).join(" · ");
      if (when) h += '<span class="wc-when">' + esc(when) + "</span>";
      h += '<span class="wc-cta">' + esc(u.viewProject) + icon("arrow", 15) + "</span></span></a>";
    });
    h += "</div>";
    var prevF = P.folders[idx - 1], nextF = P.folders[idx + 1];
    h += '<nav class="pager">';
    if (prevF) h += '<a href="#/' + esc(prevF.id) + '">← ' + esc(u.previous) + "<b>" + esc(prevF.title) + "</b></a>";
    if (nextF) h += '<a class="next" href="#/' + esc(nextF.id) + '">' + esc(u.next) + " →<b>" + esc(nextF.title) + "</b></a>";
    h += "</nav></div></section>";
    return h;
  }

  /* ---------- one item ---------- */
  var lightboxList = [];
  function itemView(f, it) {
    var u = P.ui;
    document.title = it.title + " — " + P.person.name;
    lightboxList = [];
    var h = '<section class="view"><div class="container">';
    h += '<nav class="crumbs"><a href="#/work">' + esc(u.allFolders) + '</a><span class="sep">/</span><a href="#/' + esc(f.id) + '">' + esc(f.title) + '</a><span class="sep">/</span><span>' + esc(it.title) + "</span></nav>";
    var facts = it.facts || [];
    h += '<div class="detail' + (facts.length ? "" : " single") + '"><div>';
    if (it.kind) h += '<span class="eyebrow">' + esc(it.kind) + "</span>";
    h += '<h1 class="d-title">' + esc(it.title) + "</h1>";
    var when = [it.date, it.context].filter(Boolean).join(" · ");
    if (when) h += '<p class="d-when">' + esc(when) + "</p>";
    if (it.badge) h += '<span class="d-badge">' + esc(it.badge) + "</span>";
    if (it.summary) h += '<p class="d-lead">' + esc(it.summary) + "</p>";
    if (it.role) h += '<div class="mypart"><b>' + esc(u.myPart) + "</b>" + esc(it.role) + "</div>";
    if ((it.body || []).length) h += '<div class="d-body">' + it.body.map(function (x) { return "<p>" + esc(x) + "</p>"; }).join("") + "</div>";
    if ((it.links || []).length) {
      h += '<div class="d-links">' + it.links.map(function (l) {
        return '<a class="btn ' + (ext(l.url) ? "btn-primary" : "btn-ghost") + '" href="' + esc(l.url) + '"' + ext(l.url) + ">" + esc(l.label) + (ext(l.url) ? " ↗" : "") + "</a>";
      }).join("") + "</div>";
    }
    h += "</div>";
    if (facts.length) h += '<dl class="facts">' + facts.map(function (x) { return "<div><dt>" + esc(x[0]) + "</dt><dd>" + esc(x[1]) + "</dd></div>"; }).join("") + "</dl>";
    h += "</div>";

    var media = it.media || [];
    if (media.length) {
      h += '<h2 class="block-title">' + esc(u.media) + '</h2><div class="gallery">';
      media.forEach(function (m, k) {
        // phone-format videos (vertical: true) sit side by side in one row instead of filling the full width
        var reel = m.type === "video" && m.vertical, prevReel = k > 0 && media[k - 1].type === "video" && media[k - 1].vertical;
        if (reel && !prevReel) h += '<div class="reels">';
        if (m.type === "video") {
          h += '<figure class="video' + (reel ? " vertical" : "") + '"><video controls playsinline preload="none"' + (m.poster ? ' poster="' + esc(m.poster) + '"' : "") + '><source src="' + esc(m.src) + '" type="video/mp4"></video>';
        } else {
          var i = lightboxList.push(m) - 1;
          h += '<figure><img src="' + esc(m.src) + '" alt="' + esc(m.caption || it.title) + '" loading="lazy" data-lb="' + i + '">';
        }
        h += (m.caption ? "<figcaption>" + esc(m.caption) + "</figcaption>" : "") + "</figure>";
        var nx = media[k + 1];
        if (reel && !(nx && nx.type === "video" && nx.vertical)) h += "</div>";
      });
      h += "</div>";
    }
    var proofs = it.proofs || [];
    if (proofs.length) {
      h += '<h2 class="block-title">' + esc(u.proof) + '</h2><div class="proofs">';
      proofs.forEach(function (p) {
        h += '<a class="proof" href="' + esc(p.file) + '" target="_blank" rel="noopener">';
        if (p.image) h += '<img src="' + esc(p.image) + '" alt="' + esc(p.label) + '" loading="lazy">';
        h += "<span>" + esc(p.label) + "<em>" + esc(u.openPdf) + " ↗</em></span></a>";
      });
      h += "</div>";
    }
    var idx = f.items.indexOf(it), prev = f.items[idx - 1], next = f.items[idx + 1];
    h += '<nav class="pager">';
    if (prev) h += '<a href="#/' + esc(f.id) + "/" + esc(prev.id) + '">← ' + esc(u.previous) + "<b>" + esc(prev.title) + "</b></a>";
    if (next) h += '<a class="next" href="#/' + esc(f.id) + "/" + esc(next.id) + '">' + esc(u.next) + " →<b>" + esc(next.title) + "</b></a>";
    h += "</nav></div></section>";
    return h;
  }

  /* ---------- lightbox ---------- */
  var lb = document.getElementById("lightbox"), lbImg = lb.querySelector("img"), lbCap = lb.querySelector("figcaption"), lbPos = 0, lbReturn = null;
  function lbShow(i) {
    lbPos = (i + lightboxList.length) % lightboxList.length;
    var m = lightboxList[lbPos];
    lbImg.src = m.src; lbImg.alt = m.caption || ""; lbCap.textContent = m.caption || "";
  }
  function lbOpen(i) { lbReturn = document.activeElement; lbShow(i); lb.hidden = false; document.body.style.overflow = "hidden"; lb.querySelector(".lb-close").focus(); }
  function lbClose() { lb.hidden = true; document.body.style.overflow = ""; if (lbReturn) lbReturn.focus(); }
  app.addEventListener("click", function (e) { var t = e.target.closest("[data-lb]"); if (t) lbOpen(+t.getAttribute("data-lb")); });
  lb.addEventListener("click", function (e) {
    if (e.target.closest(".lb-prev")) lbShow(lbPos - 1);
    else if (e.target.closest(".lb-next")) lbShow(lbPos + 1);
    else if (e.target.closest(".lb-close") || e.target === lb) lbClose();
  });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") lbClose();
    if (e.key === "ArrowLeft") lbShow(lbPos + (lang === "ar" ? 1 : -1));
    if (e.key === "ArrowRight") lbShow(lbPos + (lang === "ar" ? -1 : 1));
  });

  /* ---------- reveal on scroll ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }) : null;
  function observe() {
    document.querySelectorAll(".reveal").forEach(function (el) { if (io) io.observe(el); else el.classList.add("in"); });
  }

  /* ---------- journey timeline ---------- */
  function wordRing(word, i) {
    var id = "tlw" + i;
    // circle path starting at 9 o'clock and running through the bottom, so the word sits upright under the photo
    return '<svg class="tl-word" viewBox="0 0 220 220" aria-hidden="true"><defs><path id="' + id + '" d="M110,110 m-96,0 a96,96 0 1,0 192,0 a96,96 0 1,0 -192,0"/></defs>' +
      '<text><textPath href="#' + id + '" startOffset="' + (((i % 2 === 1) !== (lang === "ar") ? 27 : 4) + (lang === "ar" ? 13 : 0)) + '%">' + esc(word) + " \u2022</textPath></text></svg>";
  }
  var TL = null;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  function tlLayout() {
    var tl = document.getElementById("tl");
    if (!tl) { TL = null; return; }
    var svg = tl.querySelector(".tl-path"), box = tl.getBoundingClientRect();
    var W = tl.clientWidth, H = tl.offsetHeight;
    var pts = Array.prototype.map.call(tl.querySelectorAll(".tl-photo"), function (p) {
      var r = p.getBoundingClientRect();
      return [r.left - box.left + r.width / 2, r.top - box.top + r.height / 2];
    });
    if (!pts.length) return;
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.setAttribute("width", W); svg.setAttribute("height", H);
    var f = function (n) { return n.toFixed(1); };
    // leave each photo downward, swing across in the gap, and drop into the next photo, like a ribbon
    var seg = function (a, b) {
      var dy = b[1] - a[1], dx = b[0] - a[0];
      return " C" + f(a[0] - dx * 0.12) + " " + f(a[1] + dy * 1.05) + " " + f(b[0] + dx * 0.12) + " " + f(b[1] - dy * 1.05) + " " + f(b[0]) + " " + f(b[1]);
    };
    var d = "M" + f(pts[0][0] - 40) + " 0 C" + f(pts[0][0] - 40) + " " + f(pts[0][1] * 0.6) + " " + f(pts[0][0]) + " " + f(pts[0][1] * 0.4) + " " + f(pts[0][0]) + " " + f(pts[0][1]);
    var tmp = document.createElementNS("http://www.w3.org/2000/svg", "path");
    svg.appendChild(tmp);
    var anchors = [[0, 0]];
    tmp.setAttribute("d", d); anchors.push([pts[0][1], tmp.getTotalLength()]);
    for (var i = 1; i < pts.length; i++) { d += seg(pts[i - 1], pts[i]); tmp.setAttribute("d", d); anchors.push([pts[i][1], tmp.getTotalLength()]); }
    var last = pts[pts.length - 1];
    d += " C" + f(last[0]) + " " + f(last[1] + 80) + " " + f(last[0] + 40) + " " + f(H - 60) + " " + f(last[0] + 40) + " " + f(H);
    tmp.setAttribute("d", d);
    var total = tmp.getTotalLength();
    anchors.push([H, total]);
    svg.removeChild(tmp);
    tl.querySelector(".tl-track").setAttribute("d", d);
    var draw = tl.querySelector(".tl-draw");
    draw.setAttribute("d", d);
    draw.style.strokeDasharray = total + " " + total;
    TL = { el: tl, draw: draw, total: total, anchors: anchors, ys: pts.map(function (p) { return p[1]; }), steps: tl.querySelectorAll(".tl-step") };
    tlScroll();
  }
  function tlScroll() {
    if (!TL || !document.body.contains(TL.el)) return;
    var r = TL.el.getBoundingClientRect();
    var y = reduceMotion.matches ? Infinity : window.innerHeight * 0.62 - r.top; // how far down the timeline the reader is
    var A = TL.anchors, len = TL.total;
    if (y < A[A.length - 1][0]) {
      len = 0;
      for (var i = 1; i < A.length; i++) {
        if (y <= A[i][0]) { var t = (y - A[i - 1][0]) / ((A[i][0] - A[i - 1][0]) || 1); len = A[i - 1][1] + Math.max(0, t) * (A[i][1] - A[i - 1][1]); break; }
      }
    }
    TL.draw.style.strokeDashoffset = String(TL.total - len);
    for (var k = 0; k < TL.steps.length; k++) TL.steps[k].classList.toggle("on", TL.ys[k] <= y + 40);
  }
  var tlTick = false;
  function tlQueue(fn) { if (tlTick) return; tlTick = true; requestAnimationFrame(function () { tlTick = false; fn(); }); }
  window.addEventListener("scroll", function () { tlQueue(tlScroll); }, { passive: true });
  window.addEventListener("resize", function () { tlQueue(tlLayout); });
  window.addEventListener("load", tlLayout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(tlLayout);

  /* ---------- router ---------- */
  var lastView = null;
  function route() {
    var parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    var f = parts[0] && findFolder(parts[0]);
    var it = f && parts[1] && f.items.filter(function (x) { return x.id === parts[1]; })[0];
    var section = !f && parts[0] && SECTIONS.indexOf(parts[0]) >= 0 ? parts[0] : null;
    if (!lb.hidden) lbClose();
    var view = it ? "item:" + f.id + "/" + it.id : f ? "folder:" + f.id : "home";
    if (view !== lastView) {
      app.innerHTML = it ? itemView(f, it) : f ? folderView(f) : home();
      observe();
      tlLayout();
      lastView = view;
      if (!section) window.scrollTo(0, 0);
    }
    if (section) {
      var el = document.getElementById(section);
      if (el) setTimeout(function () { el.scrollIntoView({ behavior: "smooth" }); }, 30);
    }
    document.querySelectorAll("#navlinks a").forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#/" + section); });
  }
  window.addEventListener("hashchange", route);

  /* ---------- nav: scroll state, burger, language ---------- */
  var nav = document.getElementById("nav");
  var onScroll = function () { nav.classList.toggle("scrolled", window.scrollY > 30); };
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
  var links = document.getElementById("navlinks");
  document.getElementById("burger").addEventListener("click", function () { links.classList.toggle("open"); });
  links.addEventListener("click", function (e) {
    var b = e.target.closest("[data-lang]");
    if (b) {
      lang = b.getAttribute("data-lang");
      try { localStorage.setItem(LKEY, lang); } catch (err) {}
      if (/[?&]lang=/.test(location.search)) history.replaceState(null, "", location.pathname + location.hash);
      P = build(lang); chrome(); lastView = null; route();
      return;
    }
    if (e.target.closest("a")) links.classList.remove("open");
  });

  chrome();
  route();
})();

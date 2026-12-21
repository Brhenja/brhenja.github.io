/* Motor del sitio. Lee window.SITE (config.js) y arma toda la página. No hace falta tocarlo. */
(function () {
  "use strict";
  /* Modo edición: lo usa el panel (Velin Admin) dentro de la vista previa (?edit=1). En el sitio público no hace nada. */
  var EDIT = /[?&]edit=1(&|$)/.test(location.search), lastRaw = window.SITE || {}, relData = null, curSel = null, editing = null;
  var C, T, UI, R, cats;
  function setC(raw) {
    C = window.siteMerge(window.SITE_DEFAULTS, raw || {});
    if (window.SITE_NEWS) C.news = window.SITE_NEWS;   // novedades compartidas (news.js)
    if (EDIT) { C.fx.boot.enabled = false; C.fx.dust.enabled = false; C.audio.music = ""; C.audio.click = ""; }
    var PV = !EDIT && C.ui.previews && /[?&](bg|d)=/.test(location.search) && new URLSearchParams(location.search);
    if (PV) {   // vista previa: ?bg=1|2|3 (madera, XMB, liso quieto) y ?d=flat|25
      var bgm = { "1": "wood", "2": "xmb", "3": "plain" }, bv = PV.get("bg"), dv = PV.get("d");
      if (bgm[bv]) C.theme.bgStyle = bgm[bv];
      if (dv === "flat" || dv === "25") C.theme.depth = dv === "25" ? "d25" : "flat";
    }
    if (!EDIT && !PV && C.ui.bgSwitch !== false) { try { var sb = localStorage.getItem("site-bg"); if (sb === "wood" || sb === "plain") C.theme.bgStyle = sb; } catch (e) {} }
    T = C.theme; UI = C.ui; R = C.release; cats = C.cats || [];
  }
  setC(lastRaw);
  function F(p) { return EDIT ? ' data-f="' + p + '"' : ""; }
  var $ = function (s) { return document.querySelector(s); };
  var state = { cat: 0, sel: {} };

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]; }); }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function safeUrl(u) { u = String(u == null ? "" : u).trim(); return /^[\s\x00-\x1f]*(javascript|data|vbscript):/i.test(u) ? "#" : u; }
  function isHttp(u) { return /^https?:/i.test(String(u || "")); }

  /* Texto con formato mínimo: **negrita**, [texto](url), {ver}, {date}, saltos de línea */
  function inline(t) {
    var s = esc(t);
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, a, u) {
      return '<a href="' + safeUrl(u) + '"' + (isHttp(u) ? ' target="_blank" rel="noopener"' : "") + ">" + a + "</a>";
    });
    s = s.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
    s = s.replace(/\{ver\}/g, "<span data-ver>" + esc(R.fallbackVer) + "</span>");
    s = s.replace(/\{date\}/g, "<span data-reldate>" + esc(R.fallbackDate) + "</span>");
    return s.replace(/\n/g, "<br>");
  }

  /* ---------- Tema y metadatos ---------- */
  function applyTheme() { window.siteApplyTheme(T); }
  function applyMeta() {
    var m = C.meta;
    document.documentElement.lang = m.lang || "es";
    if (m.title) document.title = m.title;
  }

  /* ---------- Arte de las carátulas ---------- */
  var artN = 0;
  function rng(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function art(a, b, motif, seed) {
    var r = rng(seed || 1), g = "", i, x, y, gold = "hsla(" + C.fx.artGold + ",", id = "g" + (++artN);
    function c(h, l) { return "hsla(" + h + ",52%," + l + "%,1)"; }
    if (motif === "lozenge") { for (y = 0; y < 9; y++) for (x = 0; x < 6; x++) { var cx = x * 40 + (y % 2 ? 20 : 0), cy = y * 36; g += '<polygon points="' + cx + "," + (cy - 16) + " " + (cx + 14) + "," + cy + " " + cx + "," + (cy + 16) + " " + (cx - 14) + "," + cy + '" fill="' + (r() < .5 ? gold + (.1 + r() * .2).toFixed(2) + ")" : "none") + '" stroke="' + gold + '.3)" stroke-width="1.5"/>'; } }
    else if (motif === "checker") { for (y = 0; y < 15; y++) for (x = 0; x < 10; x++) if ((x + y) % 2 === 0) g += '<rect x="' + x * 20 + '" y="' + y * 20 + '" width="20" height="20" fill="' + gold + (.07 + r() * .1).toFixed(2) + ')"/>'; }
    else if (motif === "stripes") { for (i = -4; i < 14; i++) g += '<rect x="' + (i * 20) + '" y="0" width="' + (6 + r() * 8).toFixed(0) + '" height="300" fill="' + gold + (.08 + r() * .16).toFixed(2) + ')" transform="skewX(-18)"/>'; }
    else if (motif !== "none") { for (i = 1; i <= 9; i++) g += '<circle cx="100" cy="120" r="' + i * 16 + '" fill="none" stroke="' + gold + (.1 + i * .035).toFixed(2) + ')" stroke-width="' + (1 + r() * 2).toFixed(1) + '"/>'; }
    var frame = '<rect x="8" y="8" width="184" height="284" fill="none" stroke="' + gold + '.45)" stroke-width="1.5"/><rect x="13" y="13" width="174" height="274" fill="none" stroke="' + gold + '.2)" stroke-width="1"/>';
    return '<svg viewBox="0 0 200 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c(a, 32) + '"/><stop offset="1" stop-color="' + c(b, 11) + '"/></linearGradient></defs><rect width="200" height="300" fill="url(#' + id + ')"/>' + g + frame + "</svg>";
  }

  /* ---------- Bloques de las páginas de texto ---------- */
  function newTab(l) { return !!l.blank && !l.dl && !/^(#|mailto:)/i.test(String(l.url || "#")); }
  function isImg(u) { return /\.(png|jpe?g|gif|webp|avif)([?#].*)?$/i.test(String(u || "")); }
  function linkAttrs(l) {
    var u = l.url || "#";
    return 'href="' + esc(safeUrl(u)) + '"' + (l.dl ? ' data-dl="' + esc(l.dl) + '"' : "") + (newTab(l) ? ' target="_blank" rel="noopener"' : isImg(u) && !l.dl ? " data-zoom" : "");
  }
  function btnClass(l) { return "btn" + (l.small ? "" : " big") + (l.ghost ? " o" : ""); }
  function btnRow(items) { return '<div class="btns">' + (items || []).map(function (l) { return '<a class="' + btnClass(l) + '" ' + linkAttrs(l) + ">" + esc(l.label) + "</a>"; }).join("") + "</div>"; }
  function heading(tag, b) { var h = "<" + tag + F("text") + ">" + esc(b.text) + "</" + tag + ">"; return b.eyebrow ? '<div class="hd">' + eyebrow(b.eyebrow, "eyebrow") + h + "</div>" : h; }
  function eyebrow(t, f) { return t ? '<div class="eyebrow"' + (f ? F(f) : "") + ">" + esc(t) + "</div>" : ""; }
  function statItems(items, pre) {
    return (items || []).map(function (i, n) {
      var q = pre + "." + n + ".";
      return '<div class="stat glass' + (i.hot ? " hot" : "") + '">' + eyebrow(i.label, q + "label") + '<span class="big"' + F(q + "value") + ">" + esc(i.value) + "</span>" + (i.note ? "<p" + F(q + "note") + ">" + inline(i.note) + "</p>" : "") + "</div>";
    }).join("");
  }
  var BLOCKS = {
    /* Encabezado. Campos nuevos (opcionales): eyebrow, accent, lead, buttons, note, image, bg. Los viejos (icon, title, subtitle) siguen andando. */
    hero: function (b) {
      var sl = b.sides && b.sides.length ? b.sides : b.side ? [b.side] : [], sk = b.sides && b.sides.length ? "sides." : "side.";
      var sideHtml = sl.map(function (sd, n) {
        if (!sd || !(sd.title || sd.text)) return "";
        var q = sk === "side." ? "side." : sk + n + ".", tg = sd.url ? "a" : "div";
        return "<" + tg + ' class="side glass"' + (sd.url ? " " + linkAttrs(sd) : "") + ">" + (sd.image ? '<img src="' + esc(sd.image) + '" alt="">' : "") + eyebrow(sd.kicker, q + "kicker") +
          (sd.title ? "<strong" + F(q + "title") + ">" + esc(sd.title) + "</strong>" : "") + (sd.text ? "<p" + F(q + "text") + ">" + inline(sd.text) + "</p>" : "") + (sd.url && sd.label ? '<span class="more">' + esc(sd.label) + " →</span>" : "") + "</" + tg + ">";
      }).join(""), multi = sl.filter(function (x) { return x && (x.title || x.text); }).length > 1;
      var art = sideHtml || (b.image ? '<img class="shot" src="' + esc(b.image) + '" alt="' + esc(b.imageAlt || "") + '">' : b.icon ? '<img class="ic" src="' + esc(b.icon) + '" alt="">' : "");
      var title = "<span" + F("title") + ">" + esc(b.title) + "</span>" + (b.accent ? ' <span class="acc"' + F("accent") + ">" + esc(b.accent) + "</span>" : "");
      return '<section class="hero' + (art ? "" : " solo") + (multi ? " multi" : "") + (b.size === "big" ? " big" : "") + (b.bg ? " has-bg" : "") + '"' + (b.bg ? ' style="--hero-bg:url(\'' + esc(safeUrl(b.bg)).replace(/'/g, "%27") + '\')"' : "") + '><div class="hero-copy">' +
        eyebrow(b.eyebrow, "eyebrow") + (b.titleIcon ? '<div class="titlerow"><h1>' + title + '</h1><img class="title-ic" src="' + esc(b.titleIcon) + '" alt=""></div>' : "<h1>" + title + "</h1>") + (b.subtitle ? '<div class="by"' + F("subtitle") + ">" + esc(b.subtitle) + "</div>" : "") +
        (b.lead ? '<p class="lead' + (b.leadStyle === "plain" ? " lead-p" : "") + '"' + F("lead") + ">" + inline(b.lead) + "</p>" : "") + ((b.buttons || []).length ? btnRow(b.buttons) : "") +
        (b.note ? '<p class="hero-note"' + F("note") + ">" + inline(b.note) + "</p>" : "") + "</div>" + (art ? '<div class="hero-art' + (multi ? " multi" : "") + '">' + art + "</div>" : "") + "</section>";
    },
    h1: function (b) { return heading("h1", b); },
    h2: function (b) { return heading("h2", b); },
    p: function (b) { return '<p class="' + (b.style === "note" ? "note" : b.style === "ver" ? "ver" : "") + '"' + F("text") + ">" + inline(b.text) + "</p>"; },
    buttons: function (b) { return btnRow(b.items); },
    /* Tarjetas de vidrio en columnas. Si una tarjeta tiene URL, toda la tarjeta es un enlace. */
    cards: function (b) {
      var cols = Math.max(1, Math.min(4, +b.columns || 3));
      return '<div class="cards" style="--cols:' + cols + '">' + (b.items || []).map(function (i, n) {
        var inner = eyebrow(i.eyebrow, "items." + n + ".eyebrow") + "<strong" + F("items." + n + ".title") + ">" + esc(i.title) + "</strong>" + (i.text ? "<p" + F("items." + n + ".text") + ">" + inline(i.text) + "</p>" : "") + (i.url && i.label ? '<span class="go">' + esc(i.label) + " →</span>" : "");
        return i.url ? '<a class="card glass" ' + linkAttrs(i) + ">" + inner + "</a>" : '<div class="card glass">' + inner + "</div>";
      }).join("") + "</div>";
    },
    /* Cifras grandes (estadísticas) */
    stats: function (b) { return '<div class="stats">' + statItems(b.items, "items") + "</div>"; },
    /* Imagen en una tarjeta de vidrio con cifras grandes al lado */
    showcase: function (b) {
      var im = b.src ? '<img src="' + esc(b.src) + '" alt="' + esc(b.alt || b.caption || "") + '" loading="lazy">' : "";
      if (im && b.link !== false) im = '<a href="' + esc(safeUrl(b.src)) + '" data-zoom>' + im + "</a>";
      return '<div class="showcase"><figure class="main glass" style="margin:0">' + eyebrow(b.eyebrow, "eyebrow") + (b.title ? "<h3" + F("title") + ">" + esc(b.title) + "</h3>" : "") + (b.text ? "<p" + F("text") + ">" + inline(b.text) + "</p>" : "") + im +
        (b.caption ? "<figcaption" + F("caption") + ">" + inline(b.caption) + "</figcaption>" : "") + (b.url && b.label ? '<a class="more" href="' + esc(safeUrl(b.url)) + '">' + esc(b.label) + " →</a>" : "") + "</figure>" +
        ((b.stats || []).length ? '<div class="stats">' + statItems(b.stats, "stats") + "</div>" : "") + "</div>";
    },
    features: function (b) { return '<div class="features">' + (b.columns || []).map(function (c, n) { return '<div class="glass"><h3' + F("columns." + n + ".title") + ">" + esc(c.title) + "</h3><ul>" + (c.items || []).map(function (i, m) { return "<li" + F("columns." + n + ".items." + m) + ">" + inline(i) + "</li>"; }).join("") + "</ul></div>"; }).join("") + "</div>"; },
    faq: function (b) { return '<div class="faq">' + (b.items || []).map(function (i, n) { return '<details class="glass"><summary>' + esc(i.q) + "</summary><p" + F("items." + n + ".a") + ">" + inline(i.a) + "</p></details>"; }).join("") + "</div>"; },
    log: function (b) { var f = b._nf ? function () { return ""; } : F; return '<div class="log">' + (b.entries || []).map(function (e, n) { return '<article class="entry glass"><div class="when"' + f("entries." + n + ".when") + ">" + esc(e.when) + "</div><div><h3" + f("entries." + n + ".title") + ">" + esc(e.title) + "</h3><p" + f("entries." + n + ".text") + ">" + inline(e.text) + "</p></div></article>"; }).join("") + "</div>"; },
    news: function (b) {
      var items = (C.news || []).filter(function (n) { return !b.only || n[b.only]; });
      if (b.limit) items = items.slice(0, +b.limit);
      return BLOCKS.log({ entries: items, _nf: true });
    },
    rows: function (b) {
      return '<div class="rows">' + (b.rows || []).map(function (r, n) {
        var k = '<span class="k"' + F("rows." + n + ".label") + ">" + esc(r.label) + "</span>", ext = "";
        if (r.whole && r.url) return '<a class="row glass" href="' + esc(safeUrl(r.url)) + '"' + ext + ">" + k + '<span class="v"' + F("rows." + n + ".value") + ">" + esc(r.value) + '</span><span class="go">↗</span></a>';
        var v = r.url ? '<a class="v" href="' + esc(safeUrl(r.url)) + '"' + ext + F("rows." + n + ".value") + ">" + esc(r.value) + "</a>" : '<span class="v"' + F("rows." + n + ".value") + ">" + esc(r.value) + "</span>";
        return '<div class="row glass">' + k + v + (r.copy ? '<button class="copy" type="button" data-copy="' + esc(r.copy) + '">' + esc(UI.copy) + "</button>" : "") + "</div>";
      }).join("") + "</div>";
    },
    defs: function (b) { return '<dl class="now glass">' + (b.items || []).map(function (i, n) { return "<dt" + F("items." + n + ".term") + ">" + esc(i.term) + "</dt><dd" + F("items." + n + ".text") + ">" + inline(i.text) + "</dd>"; }).join("") + "</dl>"; },
    img: function (b) {
      if (!b.src) return "";
      var im = '<img src="' + esc(b.src) + '" alt="' + esc(b.alt || b.caption || "") + '" loading="lazy">';
      return '<figure class="fig">' + (b.link === false ? im : '<a href="' + esc(safeUrl(b.src)) + '" data-zoom>' + im + "</a>") + (b.caption ? "<figcaption>" + inline(b.caption) + "</figcaption>" : "") + "</figure>";
    },
    html: function (b) { return b.html || ""; }
  };
  // Agrupa cada título (h1/h2) con lo que le sigue en un mismo panel (.sec).
  // Con keepOpen devuelve el panel abierto para poder meter adentro la grilla de tarjetas.
  function slug(t) { return String(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function renderPage(c, key, keepOpen) {
    key = key || "blocks";
    var open = false, out = "";
    (c.blocks || []).forEach(function (b, i) {
      var f = BLOCKS[b.type], html = f ? f(b) : "";
      if (EDIT && html) html = html.replace(/^<(\w+)/, '<$1 data-b="' + i + '" data-k="' + key + '"');
      var isH = b.type === "h1" || b.type === "h2", brk = isH || b.type === "hero" || b.type === "spot";
      if (brk && open) { out += "</div>"; open = false; }
      if (isH) { out += '<div class="sec" data-anchor="' + slug(b.id || b.text || "") + '">'; open = true; }
      out += html;
    });
    if (keepOpen) return { html: '<div class="doc' + (c.wide ? " wide" : "") + '">' + out, open: open };
    return '<div class="doc' + (c.wide ? " wide" : "") + '">' + out + (open ? "</div>" : "") + "</div>";
  }

  /* ---------- Estructura ---------- */
  applyTheme(); applyMeta();
  var pills = $("#pills"), spot = $("#spot"), stage = $("#stage");
  function chrome() {
    $(".brand-name").textContent = C.brand;
    var bi = $(".brand-icon"); if (C.brandIcon) { bi.src = C.brandIcon; bi.hidden = false; } else bi.hidden = true;
    $("#boot-name") && ($("#boot-name").textContent = C.brand);
    $("#prev").hidden = $("#next").hidden = !UI.keyNav;
    $("#prev").textContent = UI.keyPrev; $("#prev").setAttribute("aria-label", UI.prevLabel); $("#prev").title = UI.prevLabel;
    $("#next").textContent = UI.keyNext; $("#next").setAttribute("aria-label", UI.nextLabel); $("#next").title = UI.nextLabel;
    pills.setAttribute("aria-label", UI.tabsLabel);
    $("#totop").textContent = UI.toTop;
    $(".toggles").setAttribute("aria-label", UI.soundGroup);
    $("#tog-music .lbl").textContent = UI.music; $("#tog-music").title = UI.musicTitle; $("#tog-music").setAttribute("aria-label", UI.musicTitle);
    $("#tog-sfx .lbl").textContent = UI.sfx; $("#tog-sfx").title = UI.sfxTitle; $("#tog-sfx").setAttribute("aria-label", UI.sfxTitle);
    var cta = C.cta || {}, ca = $("#cta"), ll = C.langLink || {}, la = $("#lang");
    if (ca) {
      ca.hidden = !(cta.label && cta.url); ca.textContent = cta.label || ""; ca.href = safeUrl(cta.url || "#");
      if (cta.dl) ca.setAttribute("data-dl", cta.dl); else ca.removeAttribute("data-dl");
      if (cta.blank && !cta.dl) { ca.target = "_blank"; ca.rel = "noopener"; } else { ca.removeAttribute("target"); ca.removeAttribute("rel"); }
    }
    if (la) { la.hidden = !(ll.label && ll.url); la.textContent = ll.label || ""; la.href = safeUrl(ll.url || "#"); la.title = ll.title || ""; if (ll.title) la.setAttribute("aria-label", ll.title); }
    if (!(C.audio.music || C.audio.click) || !C.audio.toggles) $(".toggles").hidden = true;
    else { $(".toggles").hidden = false; $("#tog-music").hidden = !C.audio.music; $("#tog-sfx").hidden = !C.audio.click; }
  }
  chrome();
  var rootTitle = document.title;
  (function () { var nv = $(".nav"); function f() { nv.classList.toggle("scrolled", window.scrollY > 8); } addEventListener("scroll", f, { passive: true }); f(); })();
  if (EDIT) document.documentElement.classList.add("editing");
  function post(m) { try { parent.postMessage(m, location.origin); } catch (e) {} }
  function renderFooter() {
    var links = curSec ? [{ label: curSec.backLabel || ("← " + C.brand), url: "#" }] : (C.footer || []);
    $(".bar-left").innerHTML = links.map(function (f) {
      return f.url ? '<a class="url" href="' + esc(safeUrl(f.url)) + '"' + ">" + esc(f.label) + "</a>" : '<span class="url">' + esc(f.label) + "</span>";
    }).join(" ");
  }

  /* ---------- Sonido y música ---------- */
  var prefs = { music: lsGet("deck-music") !== "0", sfx: lsGet("deck-sfx") !== "0" };
  var music = null, click = null, gesture = false, lastClick = 0;
  if (C.audio.music) { music = new Audio(C.audio.music); music.loop = true; music.volume = C.audio.musicVolume; music.preload = "none"; }
  if (C.audio.click) { click = new Audio(C.audio.click); click.preload = "auto"; }
  function playMusic() { if (music && prefs.music && gesture && music.paused) { var p = music.play(); if (p && p.catch) p.catch(function () {}); } }
  function sfx() {
    if (!prefs.sfx || !click) return;
    var n = Date.now(); if (n - lastClick < 50) return; lastClick = n;
    var a = click.cloneNode(); a.volume = C.audio.clickVolume; var p = a.play(); if (p && p.catch) p.catch(function () {});
  }
  function syncToggles() {
    $("#tog-music").setAttribute("aria-pressed", prefs.music ? "true" : "false");
    $("#tog-sfx").setAttribute("aria-pressed", prefs.sfx ? "true" : "false");
  }
  ["pointerdown", "keydown", "touchend"].forEach(function (ev) { addEventListener(ev, function () { gesture = true; playMusic(); }, { passive: true }); });
  $("#tog-music").addEventListener("click", function () {
    prefs.music = !prefs.music; lsSet("deck-music", prefs.music ? "1" : "0"); syncToggles(); gesture = true;
    if (!music) return;
    if (prefs.music) playMusic(); else music.pause();
    sfx();
  });
  $("#tog-sfx").addEventListener("click", function () { prefs.sfx = !prefs.sfx; lsSet("deck-sfx", prefs.sfx ? "1" : "0"); syncToggles(); sfx(); });
  document.addEventListener("visibilitychange", function () { if (!music) return; if (document.hidden) music.pause(); else playMusic(); });
  syncToggles();

  /* ---------- Categorías, secciones y paneles ---------- */
  function isGrid(c) { return c.type === "grid"; }
  function isSec(c) { return c.type === "section"; }
  function isLink(c) { return c.type === "link"; }
  var curSec = null;   // sección abierta (null = menú principal)
  function curList() { return curSec ? (curSec.cats || []) : cats; }
  function allCats(arr, out, par) { out = out || []; (arr || []).forEach(function (c) { c._path = par ? par + "/" + c.id : c.id; out.push(c); if (isSec(c)) allCats(c.cats, out, c._path); }); return out; }
  function buildPanels() {
    stage.replaceChildren();
    allCats(cats).forEach(function (c) {
      if (isSec(c) || isLink(c)) return;
      var sec = document.createElement("section");
      sec.setAttribute("role", "tabpanel"); sec.hidden = true; sec.dataset.cat = c._path;
      if (isGrid(c)) {
        var gm = '<div class="games' + (c.wide ? " wide" : "") + '"></div>';
        if ((c.head || []).length) {
          var hp = renderPage({ blocks: c.head, wide: true }, "head", true);
          sec.innerHTML = '<div class="head">' + hp.html + (hp.open ? gm + "</div></div></div>" : "</div></div>" + gm);
        } else sec.innerHTML = gm;
        c._games = sec.querySelector(".games"); c._sel = 0;
      }
      else sec.innerHTML = renderPage(c, "blocks");
      stage.appendChild(sec); c._panel = sec;
    });
  }
  buildPanels();
  var ind = document.createElement("span"); ind.className = "pill-ind"; ind.setAttribute("aria-hidden", "true");
  function moveInd() {
    var c = cur(), t = c && c._tab;
    if (!t || !t.isConnected || !t.offsetWidth) { ind.style.opacity = 0; return; }
    try { var pp = t.parentNode; if (pp.scrollWidth > pp.clientWidth + 2) pp.scrollTo({ left: t.offsetLeft - (pp.clientWidth - t.offsetWidth) / 2, behavior: "smooth" }); } catch (x) {}
    ind.style.opacity = 1; ind.style.width = t.offsetWidth + "px"; ind.style.transform = "translateX(" + t.offsetLeft + "px)";
    if (!ind.classList.contains("on")) requestAnimationFrame(function () { requestAnimationFrame(function () { ind.classList.add("on"); }); });
  }
  addEventListener("resize", moveInd);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveInd);
  function renderPills() {
    pills.replaceChildren(ind); ind.classList.remove("on");
    curList().forEach(function (c) {
      var b = document.createElement("button");
      b.className = "pill"; b.type = "button"; b.setAttribute("role", "tab");
      b.innerHTML = '<span class="label">' + esc(c.label) + "</span>" + (isGrid(c) ? '<span class="count">' + (c.items || []).length + "</span>" : "");
      b.addEventListener("click", function () { if (isLink(c)) { sfx(); location.href = c.url; return; } show(curSec, curList().indexOf(c)); sfx(); });
      pills.appendChild(b); c._tab = b;
    });
  }

  function mk(it) { return (it.kind || "") + (it.year ? (it.kind ? " · " : "") + it.year : ""); }
  function build(cat) {
    (cat.items || []).forEach(function (it, i) {
      var A = it.art || {}, links = it.links || [], el = document.createElement(links.length ? "a" : "div");
      el.className = "box" + (cat.wide ? " wide" : ""); el.tabIndex = 0; el.dataset.i = i; el.style.setProperty("--n", Math.min(i, 12));
      if (links.length) { el.href = safeUrl(links[0].url); if (newTab(links[0])) { el.target = "_blank"; el.rel = "noopener"; } else if (isImg(links[0].url) && !links[0].dl) el.setAttribute("data-zoom", ""); }
      el.setAttribute("aria-label", it.name || "");
      el.innerHTML = '<div class="thumb"><div class="art">' + art(A.a == null ? 28 : A.a, A.b == null ? 20 : A.b, A.motif, A.seed) + '</div><div class="glyph">' + esc(it.glyph) + '</div></div>' +
        '<div class="txt"><div class="title">' + esc(it.name) + '</div><div class="mob"><span class="mk"></span><span class="md">' + esc(it.desc) + "</span></div></div>";
      var thumb = el.querySelector(".thumb"), glyph = el.querySelector(".glyph");
      it._el = el;
      it._fill = function () { el.querySelector(".mk").textContent = mk(it); };
      it._fill();
      if (it.icon) {
        var im = new Image(); im.className = "icon" + (it.iconRound ? " round" : ""); im.alt = "";
        im.onload = function () { glyph.hidden = true; thumb.insertBefore(im, glyph); };
        im.src = it.icon;
      }
      if (it.img) {
        if (it.fit) el.classList.add("fit-contain");
        var sh = new Image(); sh.className = "shot"; sh.alt = "";
        sh.onerror = function () { if (it.imgFallback && sh.src.indexOf(it.imgFallback) < 0) sh.src = it.imgFallback; };
        sh.onload = function () { el.classList.add("has-shot"); if (!it.keepGlyph) glyph.hidden = true; if (!sh.parentNode) thumb.insertBefore(sh, glyph); };
        sh.src = it.img;
      }
      el.addEventListener("mouseenter", function () { select(cat, i, false); });
      el.addEventListener("focus", function () { if (cat._sel !== i) select(cat, i, false); });
      el.addEventListener("click", sfx);
      cat._games.appendChild(el);
    });
  }
  function buildItems() { allCats(cats).forEach(function (c) { if (isGrid(c)) build(c); }); }
  buildItems();

  function cur() { return curList()[state.cat]; }
  function boxes() { var c = cur(); return c && isGrid(c) ? Array.prototype.slice.call(c._games.children) : []; }

  function updateSpot() {
    var c = cur();
    if (!c || !isGrid(c) || !(c.items || []).length) { spot.hidden = true; return; }
    spot.hidden = false;
    var it = c.items[c._sel] || c.items[0];
    $("#spot-title").textContent = it.name || "";
    $("#spot-meta").textContent = mk(it);
    $("#spot-desc").textContent = it.desc || "";
    $("#spot-chips").innerHTML = (it.tags || []).map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join("");
    $("#spot-actions").innerHTML = (it.links || []).map(function (l) { return '<a class="btn" ' + linkAttrs(l) + ">" + esc(l.label) + "</a>"; }).join("");
  }

  function select(cat, i, scroll) {
    if (cur() !== cat) return;
    var list = boxes(); if (!list.length) return;
    i = Math.max(0, Math.min(list.length - 1, i));
    list.forEach(function (b, k) { b.classList.toggle("selected", k === i); });
    cat._sel = i;
    if (scroll) { list[i].focus({ preventScroll: true }); list[i].scrollIntoView({ block: "nearest", behavior: "smooth" }); }
    updateSpot();
  }

  /* Muestra la categoría i de la sección sec (null = menú principal) */
  function goAnchor(a) {
    if (!a || EDIT) return false;
    var c = cur(), el = c && c._panel && c._panel.querySelector('[data-anchor="' + a + '"]'); if (!el) return false;
    setTimeout(function () { var y = el.getBoundingClientRect().top + window.scrollY - (innerWidth < 700 ? 76 : 96); window.scrollTo({ top: Math.max(0, y), behavior: "smooth" }); }, 60);
    return true;
  }
  function show(sec, i, anchor) {
    if (sec !== curSec || !pills.querySelector(".pill")) {
      curSec = sec; renderPills();
      $(".brand-name").textContent = sec ? (sec.brand || sec.label) : C.brand;
      document.title = sec && sec.title ? sec.title : rootTitle;
      renderFooter();
    }
    var l = curList(); if (!l.length) return;
    i = (i + l.length) % l.length;
    if (isSec(l[i])) return show(l[i], 0, anchor);
    if (isLink(l[i])) { location.href = l[i].url; return; }
    state.cat = i;
    allCats(cats).forEach(function (c) { if (c._panel) c._panel.hidden = true; });
    l.forEach(function (c, k) { c._tab.setAttribute("aria-selected", k === i ? "true" : "false"); });
    var c = l[i]; c._panel.hidden = false;
    c._panel.classList.remove("tin"); void c._panel.offsetWidth; c._panel.classList.add("tin");
    moveInd();
    stage.scrollTop = 0; window.scrollTo(0, 0);
    if (isGrid(c)) select(c, c._sel || 0, false); else updateSpot();
    if (c._tab.scrollIntoView) c._tab.scrollIntoView({ block: "nearest", inline: "center" });
    try { history.replaceState(null, "", "#" + (sec ? sec.id + "/" : "") + c.id + (anchor ? "@" + anchor : "")); } catch (e) {}
    goAnchor(anchor);
    if (EDIT) post({ t: "tab", path: c._path });
    else if (window.siteCount) window.siteCount(location.pathname + "#" + c._path);
  }
  /* Paso con Q/E: en el menú principal se saltean las secciones */
  function step(d) {
    var l = curList(), i = state.cat, n = l.length;
    for (var k = 0; k < n; k++) { i = (i + d + n) % n; if (!isSec(l[i]) && !isLink(l[i])) break; }
    show(curSec, i);
  }

  function colsOf(list) { if (!list.length) return 1; var top = list[0].offsetTop, n = 0; for (var k = 0; k < list.length; k++) { if (list[k].offsetTop === top) n++; else break; } return n || 1; }

  var kPrev = String(UI.keyPrev).toLowerCase(), kNext = String(UI.keyNext).toLowerCase();
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var k = e.key, tag = e.target && e.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SUMMARY" || (e.target && e.target.isContentEditable)) return;
    if (UI.keyNav && k.toLowerCase() === kPrev) { step(-1); sfx(); return; }
    if (UI.keyNav && k.toLowerCase() === kNext) { step(1); sfx(); return; }
    if (k === "Escape") { show(curSec, 0); var f0 = cur(); if (f0 && isGrid(f0)) select(f0, 0, true); sfx(); return; }
    var cat = cur(), list = boxes(); if (!list.length) return;
    var cur_ = cat._sel, n = colsOf(list), next = null;
    if (k === "ArrowRight") next = cur_ + 1;
    else if (k === "ArrowLeft") next = cur_ - 1;
    else if (k === "ArrowDown") next = (cur_ + n < list.length) ? cur_ + n : (Math.floor(cur_ / n) < Math.floor((list.length - 1) / n) ? list.length - 1 : cur_);
    else if (k === "ArrowUp") next = cur_ - n;
    else if (k === "Home") next = 0;
    else if (k === "End") next = list.length - 1;
    else if (k === "Enter" && (tag === "BODY" || (e.target.classList && e.target.classList.contains("box")))) { e.preventDefault(); list[cur_].click(); return; }
    if (next != null) { e.preventDefault(); if (next >= 0 && next < list.length && next !== cur_) { select(cat, next, true); sfx(); } }
  });

  $("#totop").addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); sfx(); });
  $("#prev").addEventListener("click", function () { step(-1); sfx(); });
  $("#next").addEventListener("click", function () { step(1); sfx(); });

  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest(".copy"); if (!btn || btn.dataset.copy == null) return;
    function done(ok) { btn.textContent = ok ? UI.copied : UI.selectIt; setTimeout(function () { btn.textContent = UI.copy; }, 1600); }
    function sel() { var v = btn.parentNode.querySelector(".v"), r = document.createRange(); r.selectNodeContents(v); var s = getSelection(); s.removeAllRanges(); s.addRange(r); done(false); }
    try { navigator.clipboard.writeText(btn.dataset.copy).then(function () { done(true); }, sel); } catch (err) { sel(); }
  });

  /* ---------- Visor de imágenes ---------- */
  function openZoom(src, alt) {
    var prev = document.activeElement, o = document.createElement("div");
    o.className = "lb"; o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-label", alt || "");
    var x = document.createElement("button"); x.type = "button"; x.className = "lb-x"; x.textContent = "✕"; x.setAttribute("aria-label", UI.close || "Cerrar");
    var im = new Image(); im.alt = alt || ""; im.src = src;
    o.append(x, im); document.body.appendChild(o); x.focus();
    function close() { o.remove(); document.removeEventListener("keydown", key, true); if (prev && prev.focus) prev.focus(); }
    function key(e) { if (e.key === "Escape" || e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); close(); } }
    o.addEventListener("click", close); document.addEventListener("keydown", key, true);
  }
  document.addEventListener("click", function (e) {
    if (EDIT || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var a = e.target.closest && e.target.closest("a[data-zoom]"); if (!a) return;
    e.preventDefault();
    var im = a.querySelector("img");
    openZoom(a.href, a.getAttribute("aria-label") || (im && im.alt) || a.textContent.trim());
  });

  /* ---------- Última versión (GitHub Releases) ---------- */
  function applyRelease(j) {
    relData = j;
    var tag = j.tag_name || "";
    var date = j.published_at ? new Date(j.published_at).toLocaleDateString(R.locale || "es-AR", { day: "numeric", month: "long", year: "numeric" }) : "";
    Array.prototype.forEach.call(document.querySelectorAll("[data-ver]"), function (el) { if (tag) el.textContent = tag; });
    Array.prototype.forEach.call(document.querySelectorAll("[data-reldate]"), function (el) { if (date) el.textContent = date; });
    var found = {};
    Object.keys(R.assets || {}).forEach(function (key) {
      var re; try { re = new RegExp(R.assets[key], "i"); } catch (e) { return; }
      (j.assets || []).some(function (a) { if (re.test(a.name)) { found[key] = a.browser_download_url; return true; } });
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-dl]"), function (el) { var u = found[el.getAttribute("data-dl")]; if (u) el.href = u; });
    allCats(cats).forEach(function (c) {
      (c.items || []).forEach(function (it) {
        if (it.live && tag) it.year = (R.liveLabel || "{ver}").replace("{ver}", tag);
        (it.links || []).forEach(function (l) { if (l.dl && found[l.dl]) l.url = found[l.dl]; });
        if (it._el && it.links && it.links.length && it._el.tagName === "A") it._el.href = safeUrl(it.links[0].url);
        if (it._fill) it._fill();
      });
    });
    updateSpot();
  }
  function loadRelease() {
    if (!R.enabled || !R.repo) return;
    var key = "site-release-" + R.repo, cached = lsGet(key);
    try { if (cached) { var o = JSON.parse(cached); if (o && Date.now() - o.t < (R.cacheMinutes || 60) * 60000) { applyRelease(o.d); return; } } } catch (e) {}
    if (!window.fetch) return;
    fetch("https://api.github.com/repos/" + R.repo + "/releases/latest", { headers: { Accept: "application/vnd.github+json" } })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (j) { lsSet(key, JSON.stringify({ t: Date.now(), d: { tag_name: j.tag_name, published_at: j.published_at, assets: (j.assets || []).map(function (a) { return { name: a.name, browser_download_url: a.browser_download_url }; }) } })); applyRelease(j); })
      .catch(function () {});
  }

  /* ---------- Arranque ---------- */
  function fromHash() {
    var h = (location.hash || "").slice(1); if (C.aliases && C.aliases[h]) h = C.aliases[h];
    var at = h.indexOf("@"), anc = at >= 0 ? h.slice(at + 1) : ""; if (at >= 0) h = h.slice(0, at);
    var p = h.split("/");
    for (var k = 0; k < cats.length; k++) if (cats[k].id === p[0]) {
      if (isLink(cats[k])) return null;
      if (!isSec(cats[k])) return { sec: null, i: k, a: anc };
      var sub = cats[k].cats || [], j = 0; for (var m = 0; m < sub.length; m++) if (sub[m].id === p[1]) j = m;
      return { sec: cats[k], i: j, a: anc };
    }
    return null;
  }
  (function () {   // enlaces viejos tipo #velin/funciones -> Velin/#funciones
    var h = (location.hash || "").slice(1); if (C.aliases && C.aliases[h]) h = C.aliases[h];
    var p = h.split("/"), rd = C.redirects || {};
    if (p[0] && rd[p[0]] != null) location.replace(rd[p[0]] + (p[1] ? "#" + p.slice(1).join("/") : ""));
  })();
  if (window.siteAnalytics && !EDIT) window.siteAnalytics(C.analytics);
  var r0 = fromHash(); show(r0 ? r0.sec : null, r0 ? r0.i : 0, r0 && r0.a);
  window.addEventListener("hashchange", function () {
    var r = fromHash();
    if (r) { if (r.sec !== curSec || cur() !== curList()[r.i]) show(r.sec, r.i, r.a); else goAnchor(r.a); }
    else if (curSec) show(null, 0);
  });
  loadRelease();
  var boot = $("#boot");
  if (boot) {
    if (!C.fx.boot.enabled) boot.remove();
    else { var ms = Math.max(0, +C.fx.boot.ms || 0); boot.style.animationDelay = (ms / 1000) + "s"; setTimeout(function () { boot.remove(); }, ms + 500); }
  }

  /* ---------- Modo edición (solo con ?edit=1, dentro del panel) ---------- */
  var RESET = {}, mark = function () {};
  function findPath(p) {
    var parts = String(p || "").split("/");
    for (var k = 0; k < cats.length; k++) if (cats[k].id === parts[0]) {
      if (parts.length < 2 || !isSec(cats[k])) return isSec(cats[k]) ? { sec: cats[k], i: 0 } : { sec: null, i: k };
      var sub = cats[k].cats || [];
      for (var m = 0; m < sub.length; m++) if (sub[m].id === parts[1]) return { sec: cats[k], i: m };
      return { sec: cats[k], i: 0 };
    }
    return null;
  }
  function catByPath(p) { var r = null; allCats(cats).forEach(function (c) { if (c._path === p) r = c; }); return r; }
  function applyCfg(raw) {
    var sy = window.scrollY, c0 = cur(), cp = c0 ? c0._path : null, selI = c0 && isGrid(c0) ? c0._sel : 0;
    setC(raw); applyTheme(); applyMeta(); rootTitle = document.title; chrome();
    buildPanels(); buildItems();
    if (relData) applyRelease(relData);
    curSec = RESET;
    var t = cp ? findPath(cp) : null;
    if (t) { var tc = (t.sec ? t.sec.cats : cats)[t.i]; if (tc && isGrid(tc)) tc._sel = selI; show(t.sec, t.i); } else show(null, 0);
    window.scrollTo(0, sy);
    mark(curSel);
  }
  if (EDIT) {
    var hov = null, selEl = null, ui;
    var st = document.createElement("style");
    st.textContent =
      ".ed-hover{outline:2px dashed rgba(224,178,122,.9)!important;outline-offset:4px;cursor:pointer}" +
      ".ed-sel{outline:2px solid #e0b27a!important;outline-offset:4px}.box.ed-sel{outline-offset:2px}" +
      "[data-f]{cursor:text}.ed-sel [data-f]:hover{background:rgba(224,178,122,.22);border-radius:4px}" +
      "[contenteditable]{outline:2px solid #fff3d6!important;background:rgba(0,0,0,.45);border-radius:4px;min-width:24px;white-space:pre-wrap}" +
      "#ed-ui{position:absolute;pointer-events:none;z-index:9999;display:none}" +
      "#ed-ui button{pointer-events:auto;font:700 14px/1 system-ui,sans-serif;cursor:pointer}" +
      ".ed-bar{position:absolute;top:6px;right:6px;display:flex;gap:2px;background:#1d1109;border:1px solid #c4955f;border-radius:8px;padding:2px;box-shadow:0 4px 14px rgba(0,0,0,.5)}" +
      ".ed-bar button{background:none;border:0;color:#f1e2c4;width:28px;height:28px;border-radius:6px}.ed-bar button:hover{background:#6b4521}.ed-bar .x:hover{background:#a3402a}" +
      ".ed-plus{position:absolute;left:50%;bottom:-15px;transform:translateX(-50%);width:30px;height:30px;border-radius:50%;background:#e0b27a;color:#1d1109;border:2px solid #1d1109;font-size:20px!important;box-shadow:0 4px 14px rgba(0,0,0,.5)}.ed-plus:hover{background:#f1e2c4}";
    document.head.appendChild(st);
    ui = document.createElement("div"); ui.id = "ed-ui";
    ui.innerHTML = '<div class="ed-bar"><button data-op="up" title="Subir">↑</button><button data-op="down" title="Bajar">↓</button><button data-op="dup" title="Duplicar">⧉</button><button class="x" data-op="del" title="Eliminar">✕</button></div><button class="ed-plus" data-op="add" title="Agregar un bloque debajo">+</button>';
    document.body.appendChild(ui);
    function specOf(el) { var p = el.closest("[role=tabpanel]"); return { cat: p ? p.dataset.cat : "", key: el.dataset.k, i: +el.dataset.b }; }
    function place() {
      var el = hov || selEl;
      if (!el || !el.isConnected) { ui.style.display = "none"; return; }
      var r = el.getBoundingClientRect();
      ui.style.display = "block"; ui.style.left = (r.left + scrollX) + "px"; ui.style.top = (r.top + scrollY) + "px"; ui.style.width = r.width + "px"; ui.style.height = r.height + "px";
    }
    function findSel(sel) {
      if (!sel || !sel.cat) return null;
      var p = stage.querySelector('[data-cat="' + sel.cat.replace(/"/g, "") + '"]'); if (!p) return null;
      return sel.item != null ? p.querySelector('.box[data-i="' + sel.item + '"]') : p.querySelector('[data-k="' + sel.key + '"][data-b="' + sel.i + '"]');
    }
    mark = function (sel) {
      curSel = sel || null;
      if (selEl) selEl.classList.remove("ed-sel");
      selEl = findSel(curSel);
      if (selEl) {
        selEl.classList.add("ed-sel");
        if (curSel.item != null) { var cc = catByPath(curSel.cat); if (cc && cur() === cc) select(cc, curSel.item, false); }
      }
      place();
    };
    function getVal(spec, path) {
      var c = catByPath(spec.cat), o = c && c[spec.key] && c[spec.key][spec.i];
      path.split(".").forEach(function (k) { o = o == null ? o : o[k]; });
      return o == null ? "" : String(o);
    }
    function startEdit(f, b) {
      var spec = specOf(b), path = f.dataset.f, raw = getVal(spec, path), cancelled = false, multi = f.tagName === "P" || f.tagName === "DD";
      editing = f; f.textContent = raw;
      f.contentEditable = "plaintext-only"; if (f.contentEditable !== "plaintext-only") f.contentEditable = "true";
      f.focus();
      var rg = document.createRange(); rg.selectNodeContents(f); rg.collapse(false); var sl = getSelection(); sl.removeAllRanges(); sl.addRange(rg);
      function key(e) {
        if (e.key === "Escape") { cancelled = true; f.blur(); }
        else if (e.key === "Enter" && (!multi || e.ctrlKey)) { e.preventDefault(); f.blur(); }
        e.stopPropagation();
      }
      f.addEventListener("keydown", key);
      f.addEventListener("blur", function () {
        f.removeEventListener("keydown", key); f.removeAttribute("contenteditable"); editing = null;
        var v = f.innerText.replace(/\n+$/, "");
        if (cancelled || v === raw) { applyCfg(lastRaw); return; }
        post(Object.assign({ t: "edit", path: path, value: v }, spec));
      }, { once: true });
    }
    document.addEventListener("mouseover", function (e) {
      var t = e.target; if (!t.closest || t.closest("#ed-ui")) return;
      var b = t.closest("[data-b]");
      if (b !== hov) { if (hov) hov.classList.remove("ed-hover"); hov = b; if (b) b.classList.add("ed-hover"); place(); }
    });
    document.addEventListener("click", function (e) {
      var t = e.target; if (!t.closest) return;
      if (t.closest("#ed-ui")) {
        var op = t.closest("[data-op]"), el = op && (op.dataset.op === "add" ? (hov || selEl) : (selEl || hov));
        if (el) { e.preventDefault(); post(Object.assign({ t: "act", op: op.dataset.op }, specOf(el))); }
        return;
      }
      if (t.closest("#pills,#prev,#next,#totop,.toggles")) return;
      if (editing && editing.contains(t)) return;
      if (!t.closest("summary")) e.preventDefault();
      e.stopPropagation();
      var f = t.closest("[data-f]"), b = t.closest("[data-b]");
      if (f && b && b === selEl) { startEdit(f, b); return; }
      if (b) { var s = specOf(b); mark(s); post(Object.assign({ t: "select" }, s)); return; }
      var bx = t.closest(".box");
      if (bx) { var pn = bx.closest("[role=tabpanel]"), s2 = { cat: pn.dataset.cat, item: +bx.dataset.i }; mark(s2); post(Object.assign({ t: "select" }, s2)); return; }
      if (t.closest("#stage,#spot")) { mark(null); post({ t: "select", cat: null }); }
    }, true);
    document.addEventListener("dblclick", function (e) {
      var f = e.target.closest && e.target.closest("[data-f]"), b = f && f.closest("[data-b]");
      if (f && b && !editing) { e.preventDefault(); mark(specOf(b)); startEdit(f, b); }
    });
    addEventListener("scroll", place, { passive: true }); addEventListener("resize", place); setInterval(place, 500);
    addEventListener("message", function (e) {
      if (e.origin !== location.origin) return;
      var m = e.data; if (!m || typeof m !== "object") return;
      if (m.t === "cfg") { lastRaw = m.cfg; curSel = m.sel || null; if (!editing) applyCfg(lastRaw); }
      else if (m.t === "sel") mark(m.sel);
    });
    post({ t: "ready" });
  }

  /* ---------- El ícono de la portada mira al cursor ---------- */
  if (!EDIT && UI.lookAt && matchMedia("(pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var lk = { tx: 0, ty: 0, cx: 0, cy: 0, raf: 0, on: false };
    var lkImgs = function () { return document.querySelectorAll(".hero-art .ic, .title-ic"); };
    var lkStep = function () {
      lk.cx += (lk.tx - lk.cx) * .14; lk.cy += (lk.ty - lk.cy) * .14;
      var moving = Math.abs(lk.tx - lk.cx) > .002 || Math.abs(lk.ty - lk.cy) > .002;
      lkImgs().forEach(function (im) {
        var r = im.getBoundingClientRect(); if (!r.width) return;
        var dx = lk.px - (r.left + r.width / 2), dy = lk.py - (r.top + r.height / 2), d = Math.hypot(dx, dy) || 1;
        var k = lk.on ? Math.min(1, d / 260) : 0;   // cerca del ícono gira menos, lejos gira todo
        var nx = dx / d * k, ny = dy / d * k;
        var sx = im._lx = (im._lx || 0) + (nx - (im._lx || 0)) * .16, sy = im._ly = (im._ly || 0) + (ny - (im._ly || 0)) * .16;
        if (Math.abs(nx - sx) > .003 || Math.abs(ny - sy) > .003) moving = true;
        im.style.transform = "perspective(520px) rotateY(" + (sx * 26).toFixed(2) + "deg) rotateX(" + (-sy * 20).toFixed(2) + "deg) rotate(" + (im.classList.contains("ic") ? -5 + sx * 3 : 0).toFixed(2) + "deg) translate(" + (sx * 5).toFixed(1) + "px," + (sy * 4).toFixed(1) + "px)";
      });
      lk.raf = moving ? requestAnimationFrame(lkStep) : 0;
    };
    var lkKick = function () { if (!lk.raf) lk.raf = requestAnimationFrame(lkStep); };
    addEventListener("pointermove", function (e) { if (e.pointerType === "touch") return; lk.px = e.clientX; lk.py = e.clientY; lk.on = true; lkKick(); }, { passive: true });
    document.documentElement.addEventListener("pointerleave", function () { lk.on = false; lkKick(); });
  }
  /* ---------- Selector de vista previa (solo con ?bg= o ?d=) ---------- */
  if (!EDIT && UI.previews && /[?&](bg|d)=/.test(location.search)) {
    var pvq = new URLSearchParams(location.search), pvb = document.createElement("div");
    pvb.id = "pv-bar"; pvb.setAttribute("role", "group");
    var pvl = function (label, key, val, on) { var a = document.createElement("a"); a.textContent = label; a.className = on ? "on" : ""; var q = new URLSearchParams(location.search); q.set(key, val); a.href = "?" + q.toString() + location.hash; return a; };
    var curBg = pvq.get("bg") || ({ wood: "1", xmb: "2", plain: "3" })[T.bgStyle] || "1", curD = pvq.get("d") || (T.depth === "d25" ? "25" : "flat");
    pvb.appendChild(pvl("1 Madera", "bg", "1", curBg === "1")); pvb.appendChild(pvl("2 XMB", "bg", "2", curBg === "2")); pvb.appendChild(pvl("3 Liso", "bg", "3", curBg === "3"));
    pvb.appendChild(pvl("2.5D", "d", "25", curD === "25")); pvb.appendChild(pvl("Plano", "d", "flat", curD === "flat"));
    document.body.appendChild(pvb);
  }
  /* ---------- Brasas de fondo ---------- */
  var cv = $("#dust"), ctx = cv && cv.getContext("2d"), W, H, parts = [], raf;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var dustLive = false, dustWanted = function () { return !EDIT && (C.fx.dust.enabled || (C.theme && C.theme.bgStyle === "plain")); };
  if (!cv) return;
  function size() { var dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  function seedP() { parts = []; var n = Math.round(Math.min(Math.max(C.fx.dust.max, C.theme && C.theme.bgStyle === "plain" ? 55 : 0), W * H / (W < 700 ? 14000 : 20000))); for (var i = 0; i < n; i++) parts.push({ x: Math.random() * W, y: Math.random() * H, r: .6 + Math.random() * 1.6, v: .1 + Math.random() * .25, a: .12 + Math.random() * .4, p: Math.random() * 6 }); }
  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i]; if (!reduce) { p.y -= p.v; p.x += Math.sin(t / 2500 + p.p) * .15; if (p.y < -4) { p.y = H + 4; p.x = Math.random() * W; } }
      var pl = C.theme && C.theme.bgStyle === "plain"; ctx.beginPath(); ctx.arc(p.x, p.y, pl ? p.r * 1.5 : p.r, 0, 6.2832); ctx.shadowColor = "rgba(" + C.fx.dust.color + ",.9)"; ctx.shadowBlur = pl ? 10 : 0; ctx.fillStyle = "rgba(" + C.fx.dust.color + "," + Math.min(1, p.a + (pl ? .25 : 0)) + ")"; ctx.fill();
    }
    if (!reduce && dustLive) raf = requestAnimationFrame(draw);
  }
  function dustStart() { if (dustLive) return; dustLive = true; cv.style.display = ""; size(); seedP(); draw(0); }
  function dustStop() { dustLive = false; cancelAnimationFrame(raf); ctx.clearRect(0, 0, W || 0, H || 0); cv.style.display = "none"; }
  window.__siteDust = function () { if (dustWanted()) dustStart(); else dustStop(); };
  window.__siteDust();
  addEventListener("resize", function () { if (!dustLive) return; size(); seedP(); if (reduce) draw(0); });
  document.addEventListener("visibilitychange", function () { if (!dustLive) return; if (document.hidden) cancelAnimationFrame(raf); else if (!reduce) raf = requestAnimationFrame(draw); });

  /* ---------- Interruptor escondido de fondo (madera / liso) ---------- */
  if (!EDIT && UI.bgSwitch !== false) {
    var bsw = document.createElement("button"); bsw.id = "bgsw"; bsw.type = "button"; bsw.setAttribute("role", "switch"); bsw.setAttribute("aria-label", "Fondo");
    bsw.innerHTML = "<i></i>";
    var bsOn = function () { return C.theme.bgStyle === "plain"; };
    var bsPaint = function () { bsw.setAttribute("aria-checked", bsOn() ? "true" : "false"); };
    bsw.addEventListener("click", function () {
      C.theme.bgStyle = bsOn() ? "wood" : "plain";
      try { localStorage.setItem("site-bg", C.theme.bgStyle); } catch (e) {}
      if (window.siteApplyTheme) window.siteApplyTheme(C.theme);
      if (window.__siteDust) window.__siteDust();
      bsPaint();
    });
    bsPaint(); document.body.appendChild(bsw);
  }
  /* ---------- Volver arriba ---------- */
  (function () {
    var tt = $("#totop"); if (!tt || EDIT) return;
    tt.textContent = "↑"; tt.setAttribute("aria-label", UI.toTop || "Volver arriba");
    var tv = false, tk = function () { var v = window.scrollY > 520; if (v !== tv) { tv = v; tt.classList.toggle("show", v); } };
    addEventListener("scroll", tk, { passive: true }); tk();
  })();
})();

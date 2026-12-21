/* Valores por defecto de la configuración y utilidades compartidas por las tres páginas.
   Lo que no esté en config.js se toma de acá. */
(function (root) {
  var FONTS = "https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700;800;900&display=swap";
  var DEFAULTS = {
    mode: "",            // "" = página con el motor completo; "app" = HTML propio que solo usa el tema (VelinPaint)
    meta: { lang: "es", title: "", description: "", url: "", image: "", icon: "icon.png", ogTitle: "", twitterCard: "summary", alternates: [] },
    brand: "",
    brandIcon: "",       // imagen chica junto al nombre en la barra superior (vacío = sin imagen)
    theme: {
      bgDark: "#1d1109", bgMid: "#3a2412", bgLight: "#6b4521",
      tan: "#c4955f", cream: "#f1e2c4", dim: "#d3bd98",
      deep: "#140a03", shade: "#1e1208", bootBg: "#1d1109",
      btnTop: "#8f5d2d", btnBottom: "#5f3a1b", btnHoverTop: "#9a6630", btnHoverBottom: "#6b4322",
      btnBorder: "#e0b27a", btnText: "#fff6e4",
      fontsUrl: FONTS,
      titleFont: "Cinzel", displayFont: "Cinzel", bodyFont: "Cinzel", baseSize: 16, depth: "d25", bgStyle: "wood",
      radius: 14, glassBlur: 10, glassAlpha: 0.6, borderAlpha: 0.27
    },
    fx: {
      boot: { enabled: false, ms: 1000 },
      dust: { enabled: false, max: 40, color: "245,196,120" },
      artGold: "36,58%,64%"
    },
    audio: { music: "", click: "", musicVolume: 0.28, clickVolume: 0.5, toggles: true },
    footer: [],
    cta: { label: "", url: "", dl: "", blank: false },      // botón fijo en la barra superior (ej: Descargar)
    langLink: { label: "", url: "", title: "" },            // enlace a otro idioma (ej: EN → en/)
    analytics: { goatcounter: "" },                         // código de GoatCounter (estadísticas sin cookies)
    release: {
      enabled: false, repo: "", cacheMinutes: 60, locale: "es-AR",
      liveLabel: "Última versión {ver}", fallbackVer: "", fallbackDate: "", assets: {}
    },
    ui: {
      prevLabel: "Categoría anterior", nextLabel: "Categoría siguiente", tabsLabel: "Categorías",
      soundGroup: "Sonido", music: "Música", musicTitle: "Música de fondo", sfx: "Sonido", sfxTitle: "Sonido de click",
      copy: "Copiar", copied: "Copiado", selectIt: "Seleccionalo", toTop: "↑ Categorías", keyPrev: "Q", keyNext: "E", keyNav: false, previews: false, lookAt: true, bgSwitch: true, close: "Cerrar"
    },
    aliases: {},
    news: [],
    newsFile: "",
    newsExports: [],
    redirects: {},
    cats: []
  };

  function isObj(o) { return o && typeof o === "object" && !Array.isArray(o); }
  function merge(a, b) {
    var r = {}, k;
    for (k in a) r[k] = isObj(a[k]) ? merge(a[k], {}) : a[k];
    for (k in b) r[k] = (isObj(b[k]) && isObj(r[k])) ? merge(r[k], b[k]) : b[k];
    return r;
  }

  function hexRgb(h) {
    h = String(h || "").replace("#", ""); if (h.length === 3) h = h.replace(/./g, "$&$&");
    var n = parseInt(h, 16);
    return (h.length !== 6 || isNaN(n)) ? "0 0 0" : (n >> 16 & 255) + " " + (n >> 8 & 255) + " " + (n & 255);
  }
  function num(v, d) { v = parseFloat(v); return isNaN(v) ? d : v; }

  /* Vuelca el tema (config.theme) a variables CSS de :root y carga las fuentes. Lo usan el motor y VelinPaint. */
  function applyTheme(T) {
    var D = DEFAULTS.theme; T = merge(D, T || {});
    var r = document.documentElement.style, v = {
      "--bg-dark": T.bgDark, "--bg-mid": T.bgMid, "--bg-light": T.bgLight, "--tan": T.tan, "--cream": T.cream, "--dim": T.dim,
      "--boot-bg": T.bootBg, "--btn-top": T.btnTop, "--btn-bottom": T.btnBottom, "--btn-hot-top": T.btnHoverTop, "--btn-hot-bottom": T.btnHoverBottom,
      "--btn-border": T.btnBorder, "--btn-text": T.btnText,
      "--tan-rgb": hexRgb(T.tan), "--cream-rgb": hexRgb(T.cream), "--deep-rgb": hexRgb(T.deep), "--shade-rgb": hexRgb(T.shade),
      "--title": '"' + T.titleFont + '", Georgia, serif',
      "--display": '"' + T.displayFont + '", Georgia, serif',
      "--body": '"' + T.bodyFont + '", "Segoe UI", system-ui, sans-serif',
      "--base-size": num(T.baseSize, 16) + "px",
      "--radius": num(T.radius, 14) + "px", "--blur": num(T.glassBlur, 10) + "px",
      "--glass-a": num(T.glassAlpha, 0.6), "--line-a": num(T.borderAlpha, 0.27)
    };
    for (var k in v) r.setProperty(k, v[k]);
    var cl = document.documentElement.classList; cl.toggle("d25", T.depth === "d25"); cl.toggle("wood", T.bgStyle === "wood"); cl.toggle("xmb", T.bgStyle === "xmb"); xmb(T.bgStyle === "xmb");
    if (T.fontsUrl && !document.querySelector('link[href="' + String(T.fontsUrl).replace(/"/g, "") + '"]')) {
      var l = document.createElement("link"); l.rel = "stylesheet"; l.href = T.fontsUrl; document.head.appendChild(l);
    }
  }

  /* Estadísticas sin cookies (GoatCounter). Sin código no hace nada. */
  var gcQueue = [], gcLast = "";
  function siteAnalytics(a) {
    var code = a && String(a.goatcounter || "").trim();
    if (!code || !/^[a-z0-9-]+$/i.test(code) || /[?&]edit=1/.test(location.search) || root.__gc) return;
    root.__gc = true;
    var s = document.createElement("script"); s.async = true; s.src = "https://gc.zgo.at/count.js";
    s.setAttribute("data-goatcounter", "https://" + code + ".goatcounter.com/count"); s.setAttribute("data-goatcounter-settings", '{"no_onload":true}');
    s.onload = function () { gcQueue.splice(0).forEach(function (p) { root.goatcounter.count({ path: p }); }); };
    document.head.appendChild(s);
  }
  function siteCount(p) {
    if (!root.__gc || p === gcLast) return; gcLast = p;
    if (root.goatcounter && root.goatcounter.count) root.goatcounter.count({ path: p }); else gcQueue.push(p);
  }
  root.siteAnalytics = siteAnalytics; root.siteCount = siteCount;
  root.SITE_DEFAULTS = DEFAULTS;
  root.siteMerge = merge;

  /* Fondo animado estilo XMB: ondas translucidas + particulas (canvas, liviano) */
  var XS = null;
  function xmb(on) {
    if (typeof document === "undefined") return;
    if (!on) { if (XS) { XS.stop(); XS = null; } return; }
    if (XS) { XS.color(); return; }
    var cv = document.createElement("canvas"); cv.id = "xmb-bg";
    cv.setAttribute("aria-hidden", "true");
    cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none";
    document.body.insertBefore(cv, document.body.firstChild);
    var cx = cv.getContext("2d"), W = 0, H = 0, raf = 0, last = 0, t0 = 0, rgb = [200, 160, 110], parts = [], dpr = 1;
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    function color() {
      var v = getComputedStyle(document.documentElement).getPropertyValue("--tan-rgb").trim().split(/[ ,]+/).map(Number);
      if (v.length === 3 && !v.some(isNaN)) rgb = v;
    }
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = cv.width = Math.round(innerWidth * dpr); H = cv.height = Math.round(innerHeight * dpr);
      var n = innerWidth < 700 ? 28 : 60; parts = [];
      for (var i = 0; i < n; i++) parts.push({ x: Math.random(), y: Math.random(), r: .6 + Math.random() * 2.2, v: .004 + Math.random() * .014, p: Math.random() * 6.28 });
    }
    function rg(a) { return "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + "," + a + ")"; }
    function frame(ts) {
      var t = (ts - t0) / 1000;
      cx.clearRect(0, 0, W, H);
      cx.globalCompositeOperation = "lighter";
      var bands = innerWidth < 700 ? 3 : 5;
      for (var k = 0; k < bands; k++) {
        var base = H * (.34 + k * .12), amp = H * (.05 + k * .012), f = 1.3 + k * .35, sp = .12 + k * .035, th = H * (.05 + .015 * k);
        cx.beginPath();
        var st = Math.max(8, Math.round(W / 70)), x, y;
        for (x = 0; x <= W + st; x += st) { y = base + Math.sin(x / W * f * 6.28 + t * sp * 3 + k) * amp + Math.sin(x / W * 2.7 * 6.28 - t * sp * 2 + k * 2) * amp * .4; cx.lineTo(x, y); }
        for (x = W + st; x >= 0; x -= st) { y = base + th + Math.sin(x / W * f * 6.28 + t * sp * 3 + k + .5) * amp + Math.sin(x / W * 2.7 * 6.28 - t * sp * 2 + k * 2 + .4) * amp * .4; cx.lineTo(x, y); }
        cx.closePath();
        var g = cx.createLinearGradient(0, base - amp, 0, base + th + amp);
        g.addColorStop(0, rg(0)); g.addColorStop(.5, rg(.12 - k * .014)); g.addColorStop(1, rg(0));
        cx.fillStyle = g; cx.fill();
      }
      for (var i = 0; i < parts.length; i++) {
        var q = parts[i]; q.y -= q.v * (reduce ? 0 : 1) / 60 * 2; q.p += .02;
        if (q.y < -.02) { q.y = 1.02; q.x = Math.random(); }
        var px = (q.x + Math.sin(q.p + t * .3) * .01) * W, py = q.y * H, rr = q.r * dpr * 2.4;
        var a = .22 + .18 * Math.sin(q.p * 1.7 + t);
        var gg = cx.createRadialGradient(px, py, 0, px, py, rr * 3);
        gg.addColorStop(0, rg(a)); gg.addColorStop(1, rg(0));
        cx.fillStyle = gg; cx.beginPath(); cx.arc(px, py, rr * 3, 0, 6.283); cx.fill();
      }
    }
    function loop(ts) {
      raf = requestAnimationFrame(loop);
      if (ts - last < 33) return; last = ts; frame(ts);
    }
    function start() { if (!raf && !reduce && !document.documentElement.classList.contains("editing")) raf = requestAnimationFrame(loop); }
    function pause() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }
    function vis() { document.hidden ? pause() : start(); }
    function rs() { size(); frame(performance.now()); }
    color(); size(); t0 = performance.now(); frame(t0 + 4000); start();
    document.addEventListener("visibilitychange", vis); addEventListener("resize", rs);
    XS = { color: color, stop: function () { pause(); document.removeEventListener("visibilitychange", vis); removeEventListener("resize", rs); cv.remove(); } };
  }
  root.siteApplyTheme = applyTheme;
  root.siteHexRgb = hexRgb;
  if (typeof module !== "undefined" && module.exports) module.exports = { DEFAULTS: DEFAULTS, merge: merge };
})(typeof window !== "undefined" ? window : globalThis);

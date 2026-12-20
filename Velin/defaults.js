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
      copy: "Copiar", copied: "Copiado", selectIt: "Seleccionalo", toTop: "↑ Categorías", keyPrev: "Q", keyNext: "E", keyNav: false, close: "Cerrar"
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
    var cl = document.documentElement.classList; cl.toggle("d25", T.depth === "d25"); cl.toggle("wood", T.bgStyle === "wood");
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
  root.siteApplyTheme = applyTheme;
  root.siteHexRgb = hexRgb;
  if (typeof module !== "undefined" && module.exports) module.exports = { DEFAULTS: DEFAULTS, merge: merge };
})(typeof window !== "undefined" ? window : globalThis);

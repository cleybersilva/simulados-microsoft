/* Preferências compartilhadas (tema e acessibilidade) do hub e de todos os simulados.
   Script clássico e síncrono no <head>: aplica tudo antes da primeira pintura, sem "piscar" o tema. */
(function () {
  "use strict";
  var KEY = "mslh-prefs-v1";
  var DEFAULTS = {
    theme: "system",      // light | dark | system
    font: 100,            // % do tamanho base (90 a 150)
    spacing: "normal",    // normal | wide
    contrast: false,      // alto contraste
    motion: "system",     // system | reduce
    readingFont: false,   // fonte alternativa para leitura (dislexia)
    hideDecor: false,     // oculta elementos decorativos e reduz estímulos
    focus: false,         // modo foco: esconde o que não é conteúdo
    examTime: 1,          // multiplicador de tempo nos simulados (1, 1.25, 1.5, 2)
    noTimer: false        // simulado sem cronômetro
  };
  var p = {};
  var stored = null;
  try { stored = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { stored = null; }
  for (var k in DEFAULTS) p[k] = stored && typeof stored === "object" && k in stored ? stored[k] : DEFAULTS[k];
  if (!(p.font >= 90 && p.font <= 150)) p.font = 100;
  if ([1, 1.25, 1.5, 2].indexOf(p.examTime) < 0) p.examTime = 1;

  var mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;

  function apply() {
    var r = document.documentElement;
    if (p.theme === "light" || p.theme === "dark") r.setAttribute("data-theme", p.theme);
    else r.removeAttribute("data-theme");
    r.style.setProperty("--a11y-scale", String(p.font / 100));
    r.classList.toggle("a11y-font", p.font !== 100);
    r.classList.toggle("a11y-spacing", p.spacing === "wide");
    r.classList.toggle("a11y-contrast", !!p.contrast);
    r.classList.toggle("a11y-reduce-motion", p.motion === "reduce" || !!(mq && mq.matches) || !!p.hideDecor);
    r.classList.toggle("a11y-reading-font", !!p.readingFont);
    r.classList.toggle("a11y-hide-decor", !!p.hideDecor);
    r.classList.toggle("a11y-focus", !!p.focus);
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) { /* armazenamento indisponível: vale só nesta aba */ }
  }

  window.MSLH = {
    KEY: KEY,
    defaults: DEFAULTS,
    get: function (k) { return p[k]; },
    all: function () { var o = {}; for (var k in p) o[k] = p[k]; return o; },
    set: function (k, v) {
      if (!(k in DEFAULTS)) return;
      p[k] = v; save(); apply();
      window.dispatchEvent(new CustomEvent("mslh:prefs", { detail: window.MSLH.all() }));
    },
    reset: function () {
      for (var k in DEFAULTS) p[k] = DEFAULTS[k];
      save(); apply();
      window.dispatchEvent(new CustomEvent("mslh:prefs", { detail: window.MSLH.all() }));
    },
    reducedMotion: function () { return document.documentElement.classList.contains("a11y-reduce-motion"); }
  };
  if (mq && mq.addEventListener) mq.addEventListener("change", apply);
  // outra aba mudou as preferências
  window.addEventListener("storage", function (e) {
    if (e.key !== KEY) return;
    try { var n = JSON.parse(e.newValue || "{}"); for (var k in DEFAULTS) if (k in n) p[k] = n[k]; } catch (x) {}
    apply();
  });
  apply();
})();

// Hub: catálogo, trilhas, indicadores, progresso local, tema e Central de acessibilidade.
// Sem dependências. Os dados vêm de data/catalog.json (gerado por scripts/sync-catalog.mjs).
import { filterCerts, sortCerts, readProgress, esc, LEVEL_ORDER, buildBackup, validateBackup } from "./lib.js";

document.documentElement.classList.add("js");
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const P = window.MSLH;
const VIEW_KEY = "mslh-view-v1";

window.addEventListener("error", (e) => console.error("[hub]", e.message));

// ---------- toast ----------
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 3800);
}

// ---------- tema ----------
const THEMES = ["system", "light", "dark"];
const THEME_LABEL = { system: "sistema", light: "claro", dark: "escuro" };
const THEME_ICON = { system: "#i-monitor", light: "#i-sun", dark: "#i-moon" };
function syncThemeUI() {
  const t = P.get("theme");
  const btn = $("#themeBtn");
  btn.setAttribute("aria-label", `Tema: ${THEME_LABEL[t]}. Alternar tema`);
  btn.title = `Tema: ${THEME_LABEL[t]}`;
  btn.querySelector("use").setAttribute("href", THEME_ICON[t]);
  $$("[data-theme-set]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.themeSet === t)));
}
function setTheme(t) {
  const swap = () => P.set("theme", t);
  if (document.startViewTransition && !P.reducedMotion()) document.startViewTransition(swap); else swap();
}
$("#themeBtn").addEventListener("click", () => {
  const next = THEMES[(THEMES.indexOf(P.get("theme")) + 1) % THEMES.length];
  setTheme(next);
  toast(`Tema ${THEME_LABEL[next]}`);
});
$$("[data-theme-set]").forEach((b) => b.addEventListener("click", () => setTheme(b.dataset.themeSet)));

// ---------- menu móvel ----------
const menuBtn = $("#menuBtn"), drawer = $("#drawer");
function closeMenu() { drawer.hidden = true; menuBtn.setAttribute("aria-expanded", "false"); menuBtn.setAttribute("aria-label", "Abrir menu"); menuBtn.querySelector("use").setAttribute("href", "#i-menu"); }
menuBtn.addEventListener("click", () => {
  const open = drawer.hidden;
  drawer.hidden = !open;
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  menuBtn.querySelector("use").setAttribute("href", open ? "#i-x" : "#i-menu");
  if (open) drawer.querySelector("a").focus();
});
drawer.addEventListener("click", (e) => { if (e.target.closest("a")) closeMenu(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !drawer.hidden) { closeMenu(); menuBtn.focus(); } });

// ---------- Central de acessibilidade ----------
const panel = $("#a11yPanel");
function syncA11yUI() {
  $$("[data-pref]", panel).forEach((i) => {
    const v = P.get(i.dataset.pref);
    i.checked = i.dataset.on ? v === i.dataset.on : !!v;
  });
  $("#fontOut").textContent = `${P.get("font")}%`;
  $("#examTime").value = String(P.get("examTime"));
  syncThemeUI();
}
function openA11y() { syncA11yUI(); panel.showModal(); }
$("#a11yBtn").addEventListener("click", openA11y);
$$("[data-open-a11y]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); closeMenu(); openA11y(); }));
if (location.hash === "#acessibilidade") openA11y();
$$("[data-close]", panel).forEach((b) => b.addEventListener("click", () => panel.close()));
panel.addEventListener("click", (e) => { if (e.target === panel) panel.close(); });
$$("[data-pref]", panel).forEach((i) => i.addEventListener("change", () => {
  P.set(i.dataset.pref, i.dataset.on ? (i.checked ? i.dataset.on : i.dataset.off) : i.checked);
}));
$$("[data-font]", panel).forEach((b) => b.addEventListener("click", () => {
  const v = Math.min(150, Math.max(90, P.get("font") + Number(b.dataset.font)));
  P.set("font", v); $("#fontOut").textContent = `${v}%`;
}));
$("#examTime").addEventListener("change", (e) => P.set("examTime", Number(e.target.value)));
$("#a11yReset").addEventListener("click", () => { P.reset(); syncA11yUI(); toast("Preferências restauradas"); });
window.addEventListener("mslh:prefs", syncA11yUI);

// leitura em voz alta (Web Speech API, quando o navegador oferece)
const speakBtn = $("#speakBtn");
if (!("speechSynthesis" in window)) {
  speakBtn.disabled = true; speakBtn.querySelector("span").textContent = "Indisponível neste navegador";
} else {
  speakBtn.addEventListener("click", () => {
    const s = window.speechSynthesis;
    if (s.speaking) { s.cancel(); speakBtn.querySelector("span").textContent = "Ouvir"; return; }
    const sel = String(window.getSelection() || "").trim();
    const text = sel || [$("#hero-title"), $(".hero .lead"), ...$$(".sec-head h2, .sec-head p")].map((n) => n.textContent).join(". ");
    const u = new SpeechSynthesisUtterance(text.slice(0, 4000));
    u.lang = "pt-BR";
    u.onend = () => { speakBtn.querySelector("span").textContent = "Ouvir"; };
    speakBtn.querySelector("span").textContent = "Parar";
    s.speak(u);
  });
}

// ---------- animações de entrada e contadores ----------
const io = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
  for (const en of entries) if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
}, { rootMargin: "0px 0px -8% 0px" }) : null;
function observe(root = document) { $$(".reveal:not(.in)", root).forEach((el) => (io ? io.observe(el) : el.classList.add("in"))); }

function countTo(el, to) {
  if (P.reducedMotion() || !Number.isFinite(to)) { el.textContent = String(to); return; }
  const from = 0, dur = 1100, t0 = performance.now();
  const step = (t) => {
    const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
    el.textContent = String(Math.round(from + (to - from) * e));
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// borda iluminada seguindo o ponteiro
document.addEventListener("pointermove", (e) => {
  const card = e.target.closest && e.target.closest(".card.glow");
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${e.clientX - r.left}px`);
  card.style.setProperty("--my", `${e.clientY - r.top}px`);
}, { passive: true });

// ---------- dados ----------
let CATALOG = null;
async function loadCatalog() {
  const res = await fetch("data/catalog.json", { cache: "no-cache" });
  if (!res.ok) throw new Error(`catalog.json: HTTP ${res.status}`);
  return res.json();
}

function totals(cat) {
  const av = cat.certifications.filter((c) => c.status === "available");
  const sum = (k) => av.reduce((n, c) => n + (c.stats?.[k] || 0), 0);
  return { certs: cat.certifications.length, available: av.length, questions: sum("questions"), labs: sum("labs"), simulados: sum("simulados"), labHours: sum("labHours") };
}

function renderCounts(cat) {
  const t = totals(cat);
  $$("[data-count-text]").forEach((el) => { el.textContent = String(t[el.dataset.countText]); });
  const statsIO = io ? new IntersectionObserver((es) => {
    for (const en of es) if (en.isIntersecting) { countTo(en.target, t[en.target.dataset.count]); statsIO.unobserve(en.target); }
  }) : null;
  $$("[data-count]").forEach((el) => (statsIO ? statsIO.observe(el) : (el.textContent = String(t[el.dataset.count]))));
}

// ---------- catálogo ----------
const form = $("#filters");
form.addEventListener("submit", (e) => e.preventDefault());
const cardsEl = $("#cards");

function progressFor(c) { return c.status === "available" ? readProgress(c, localStorage) : null; }

function certCard(c, i) {
  const pr = progressFor(c);
  const av = c.status === "available";
  const started = pr && pr.started;
  const badges = [
    av ? '<span class="badge badge-ok"><svg aria-hidden="true"><use href="#i-check"/></svg>Disponível</span>' : '<span class="badge badge-soon">Em breve</span>',
    c.isNew ? '<span class="badge badge-new">Novo</span>' : "",
  ].join("");
  const s = c.stats;
  const nums = av ? `<div class="nums">
      <div><b>${s.questions}</b><span>questões</span></div><div><b>${s.labs}</b><span>labs</span></div>
      <div><b>${s.simulados}</b><span>simulados</span></div><div><b>${s.planDays}d</b><span>de plano</span></div></div>` : "";
  const prog = av ? `<div class="prog"><div class="prog-row"><span>Seu progresso no plano</span><span>${pr.planPct}%</span></div>
      <div class="progress" role="progressbar" aria-label="Progresso no plano do ${esc(c.code)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pr.planPct}"><i style="width:${pr.planPct}%"></i></div></div>` : "";
  const actions = av
    ? `<a class="btn btn-primary btn-sm" href="${esc(c.path)}">${started ? "Continuar estudando" : "Iniciar"} <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
       ${started ? `<a class="btn btn-sm" href="${esc(c.path)}#simulados">Simulados</a>` : ""}`
    : `<span class="muted" style="font-size:.85rem">Simulado em preparação</span>`;
  const desc = c.description || `Certificação ${c.level} da área ${c.areaName}${c.expert ? ", nível Expert" : ""}${c.prerequisite ? ", com pré-requisito" : ""}.`;
  const time = av ? `<span><svg aria-hidden="true" style="width:13px;height:13px;display:inline;vertical-align:-2px"><use href="#i-clock"/></svg> ${s.planDays} dias · ~${s.labHours} h de labs</span>` : "";
  return `<article class="card cert interactive glow reveal${av ? "" : " soon"}" style="--i:${Math.min(i, 8)}" aria-labelledby="t-${esc(c.code)}">
    <div class="cert-top"><span class="cert-code">${esc(c.code)}</span><div class="cert-badges">${badges}</div></div>
    <div class="body">
      <h3 id="t-${esc(c.code)}">${esc(c.title)}</h3>
      <div class="meta"><span class="badge badge-level">${esc(c.level)}</span><span>${esc(c.areaName)}</span>${time}</div>
    </div>
    <p class="desc">${esc(desc)}</p>
    ${nums}${prog}
    <div class="actions">${actions}
      <a class="guide" href="${esc(c.guide)}" target="_blank" rel="noopener noreferrer">Guia oficial<span class="sr-only"> do ${esc(c.code)} (abre em nova aba)</span> <svg aria-hidden="true" style="width:14px;height:14px"><use href="#i-ext"/></svg></a>
    </div>
  </article>`;
}

function criteria() {
  const f = new FormData(form);
  return { q: String(f.get("q") || ""), tech: f.get("tech") || "", area: f.get("area") || "", level: f.get("level") || "", status: f.get("status") || "", sort: f.get("sort") || "relevance" };
}

function renderCatalog() {
  const c = criteria();
  const list = sortCerts(filterCerts(CATALOG.certifications, c), c.sort);
  cardsEl.innerHTML = list.length ? list.map(certCard).join("") : '<p class="empty">Nenhuma certificação com esses filtros. <button class="btn btn-sm" type="button" data-clear>Limpar filtros</button></p>';
  const active = c.q || c.tech || c.area || c.level || c.status;
  $("#clearFilters").hidden = !active;
  $("#resultCount").textContent = `${list.length} de ${CATALOG.certifications.length} certificações` + (active ? " com os filtros atuais" : "");
  observe(cardsEl);
  const params = new URLSearchParams();
  for (const k of ["q", "tech", "area", "level", "status"]) if (c[k]) params.set(k, c[k]);
  if (c.sort !== "relevance") params.set("sort", c.sort);
  const qs = params.toString();
  history.replaceState(null, "", qs ? `?${qs}${location.hash}` : location.pathname + location.hash);
}

function clearFilters() { form.reset(); renderCatalog(); form.q.focus(); }
$("#clearFilters").addEventListener("click", clearFilters);
cardsEl.addEventListener("click", (e) => { if (e.target.closest("[data-clear]")) clearFilters(); });
let debounce;
form.addEventListener("input", (e) => { clearTimeout(debounce); debounce = setTimeout(renderCatalog, e.target.name === "q" ? 140 : 0); });

function setView(v) {
  cardsEl.classList.toggle("list", v === "list");
  $$("[data-view]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === v)));
  try { localStorage.setItem(VIEW_KEY, v); } catch {}
}
$$("[data-view]").forEach((b) => b.addEventListener("click", () => setView(b.dataset.view)));

function initFilters(cat) {
  const opts = (sel, entries) => { for (const [v, label] of entries) sel.add(new Option(label, v)); };
  const used = new Set(cat.certifications.flatMap((c) => c.tech));
  opts(form.tech, Object.entries(cat.tech).filter(([k]) => used.has(k)).sort((a, b) => a[1].localeCompare(b[1], "pt-BR")));
  opts(form.area, Object.entries(cat.areas));
  const qs = new URLSearchParams(location.search);
  for (const k of ["q", "tech", "area", "level", "status", "sort"]) if (qs.get(k) && form[k]) form[k].value = qs.get(k);
  let v = "grid"; try { v = localStorage.getItem(VIEW_KEY) || "grid"; } catch {}
  setView(v);
}

// ---------- trilhas ----------
const TRACKS = [
  { id: "azure", name: "Azure: infraestrutura e arquitetura", icon: "#i-cloud", grad: "#0078D4,#38BDF8", filter: (c) => c.tech.includes("azure") && !c.tech.includes("ai") && !c.tech.includes("data") },
  { id: "ai", name: "Inteligência Artificial e agentes", icon: "#i-spark", grad: "#8B5CF6,#38BDF8", filter: (c) => c.tech.includes("ai") && (c.area === "cloud-ai") },
  { id: "data", name: "Dados, Fabric e analytics", icon: "#i-data", grad: "#06B6D4,#10B981", filter: (c) => c.tech.includes("data") || c.tech.includes("fabric") },
  { id: "security", name: "Segurança, identidade e compliance", icon: "#i-shield", grad: "#0F766E,#06B6D4", filter: (c) => c.area === "security" },
  { id: "business", name: "Soluções de negócio com IA", icon: "#i-briefcase", grad: "#7C3AED,#EC4899", filter: (c) => c.area === "business-solutions" && !c.tech.includes("m365") },
  { id: "m365", name: "Microsoft 365 e Copilot", icon: "#i-monitor", grad: "#2563EB,#7C3AED", filter: (c) => c.tech.includes("m365") },
  { id: "github", name: "GitHub e DevOps", icon: "#i-github", grad: "#111827,#6366F1", filter: (c) => c.tech.includes("github") || c.tech.includes("devops") },
];
function renderTracks(cat) {
  $("#tracks").innerHTML = TRACKS.map((t, i) => {
    const items = sortCerts(cat.certifications.filter(t.filter), "level");
    const avail = items.filter((c) => c.status === "available").length;
    const li = items.map((c) => `<li class="${c.status === "available" ? "avail" : ""}">
        ${c.status === "available" ? `<a href="${esc(c.path)}">${esc(c.code)} · ${esc(c.title)}</a>` : `<span class="t">${esc(c.code)}</span> · ${esc(c.title)}`}
        <span class="lvl">${esc(c.level)}${c.status === "available" ? " · simulado disponível" : " · em breve"}</span></li>`).join("");
    const [g1, g2] = t.grad.split(",");
    return `<article class="card track reveal" style="--i:${i}" aria-labelledby="tr-${t.id}">
      <div class="track-head"><span class="track-ico" style="background:linear-gradient(135deg,${g1},${g2})"><svg aria-hidden="true"><use href="${t.icon}"/></svg></span>
        <div><h3 id="tr-${t.id}">${esc(t.name)}</h3><small>${items.length} certificações · ${avail} com simulado</small></div></div>
      <ol class="roadmap">${li}</ol></article>`;
  }).join("");
  observe($("#tracks"));
}

// ---------- labs ----------
function renderLabs(cat) {
  const av = cat.certifications.filter((x) => x.status === "available");
  const sel = $("#labExam");
  if (!sel.options.length) {
    sel.innerHTML = av.map((x) => `<option value="${esc(x.code)}">${esc(x.code)} · ${esc(x.title)}</option>`).join("");
    const started = av.find((x) => readProgress(x, localStorage).started);
    sel.value = (started || av.find((x) => x.code === "AI-200") || av[0]).code;
    sel.addEventListener("change", () => renderLabs(CATALOG));
  }
  const c = av.find((x) => x.code === sel.value) || av[0];
  const pr = readProgress(c, localStorage);
  $("#labs").setAttribute("aria-label", `Laboratórios do ${c.code}`);
  $("#labs").innerHTML = c.stats.labList.map((l, i) => {
    const done = pr.labsDone.includes(l.id);
    const dom = l.domain === "d0" ? "Preparação" : c.stats.domains.find((d) => d.id === l.domain)?.name || "";
    return `<article class="card cert interactive reveal" style="--i:${Math.min(i, 8)}" aria-labelledby="lab-${esc(l.id)}">
      <div class="cert-top"><span class="cert-code" style="font-size:1.1rem">Lab ${esc(l.id.slice(1))}</span>
        <div class="cert-badges">${done ? '<span class="badge badge-ok"><svg aria-hidden="true"><use href="#i-check"/></svg>Concluído</span>' : ""}<span class="badge">${esc(c.code)}</span></div></div>
      <h3 id="lab-${esc(l.id)}">${esc(l.title)}</h3>
      <div class="meta"><span>${esc(dom)}</span><span>${l.minutes} min</span><span>${esc(l.cost)}</span></div>
      <div class="actions"><a class="btn btn-sm" href="${esc(c.path)}#laboratorios">Abrir roteiro <svg aria-hidden="true"><use href="#i-arrow"/></svg></a></div>
    </article>`;
  }).join("");
  observe($("#labs"));
}

// ---------- progresso ----------
function ring(pct) {
  const r = 36, len = 2 * Math.PI * r, off = len * (1 - pct / 100);
  return `<div class="ring" role="img" aria-label="${pct}% do plano concluído"><svg viewBox="0 0 84 84" aria-hidden="true"><circle class="bg" cx="42" cy="42" r="${r}"/><circle class="fg" cx="42" cy="42" r="${r}" stroke-dasharray="${len.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/></svg><b>${pct}%</b></div>`;
}
function renderProgress(cat) {
  const av = cat.certifications.filter((c) => c.status === "available");
  let firstStarted = null;
  const started = av.filter((c) => readProgress(c, localStorage).started);
  const shown = started.length ? started : av.filter((c) => c.code === "AI-200").slice(0, 1);
  $("#progressGrid").innerHTML = shown.map((c) => {
    const p = readProgress(c, localStorage);
    if (p.started && !firstStarted) firstStarted = c;
    const last = p.lastExam ? `${p.lastExam.pct}% em ${new Date(p.lastExam.when).toLocaleDateString("pt-BR")} (${esc(p.lastExam.mode)})` : "nenhum ainda";
    return `<article class="card pcard" aria-labelledby="pg-${esc(c.code)}">
      <div class="pcard-head">${ring(p.planPct)}<div><h3 id="pg-${esc(c.code)}">${esc(c.code)} · ${esc(c.title)}</h3>
        <p class="muted" style="font-size:.88rem">${p.tasksDone} de ${c.stats.planTasks} tarefas do plano · último simulado: ${last}</p></div></div>
      <div class="pstats"><div><b>${p.exams}</b><span>simulados feitos</span></div><div><b>${p.bestPct === null ? "–" : p.bestPct + "%"}</b><span>melhor nota</span></div><div><b>${p.wrong}</b><span>erros para revisar</span></div>
        <div><b>${p.labsDone.length}/${c.stats.labs}</b><span>labs concluídos</span></div><div><b>${p.domainsStudied}/${c.stats.domains.length}</b><span>domínios estudados</span></div><div><b>${p.bookmarks}</b><span>marcadores</span></div></div>
      <a class="btn btn-sm ${p.started ? "btn-primary" : ""}" href="${esc(c.path)}">${p.started ? "Continuar estudando" : "Começar o plano"} <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>
    </article>`;
  }).join("") + (started.length < av.length ? `<p class="note">Os outros ${av.length - started.length} simulados aparecem aqui assim que você começar o plano de cada um.</p>` : "") + '<p class="note">As notas dos simulados são estimativas educacionais e não equivalem à pontuação oficial dos exames Microsoft.</p>';
  const target = firstStarted || shown[0] || av[0];
  const cont = $("#continueBtn");
  if (target) cont.href = target.path;
  if (!firstStarted) cont.textContent = "Começar pelo AI-200";
  const hero = $("[data-progress-hero]");
  if (hero && target) hero.textContent = `${readProgress(target, localStorage).planPct}%`;
}

// backup: todas as chaves do hub e dos simulados
function storageKeys(cat) { return [P.KEY, VIEW_KEY, ...cat.certifications.filter((c) => c.storageKey).map((c) => c.storageKey)]; }
$("#exportBtn").addEventListener("click", () => {
  const data = buildBackup(storageKeys(CATALOG), localStorage);
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: `learning-hub-backup-${new Date().toISOString().slice(0, 10)}.json` });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  toast("Backup exportado");
});
$("#importFile").addEventListener("change", async (e) => {
  const file = e.target.files[0]; e.target.value = "";
  if (!file) return;
  try {
    if (file.size > 5_000_000) throw new Error("arquivo grande demais");
    const data = validateBackup(JSON.parse(await file.text()), storageKeys(CATALOG));
    if (!confirm(`Importar o backup de ${new Date(data.exportedAt).toLocaleString("pt-BR")}? Ele substitui o progresso atual deste navegador.`)) return;
    for (const [k, v] of Object.entries(data.items)) localStorage.setItem(k, v);
    toast("Backup importado"); setTimeout(() => location.reload(), 600);
  } catch (err) { toast(`Backup inválido: ${err.message}`); }
});
$("#resetBtn").addEventListener("click", () => {
  if (!confirm("Apagar todo o progresso de estudo deste navegador? As preferências de acessibilidade são mantidas. Esta ação não pode ser desfeita: exporte um backup antes, se quiser guardar.")) return;
  for (const c of CATALOG.certifications) if (c.storageKey) localStorage.removeItem(c.storageKey);
  renderAll(); toast("Progresso apagado");
});

// ---------- PWA ----------
if ("serviceWorker" in navigator && location.protocol === "https:") {
  navigator.serviceWorker.register("sw.js").catch((e) => console.warn("[hub] service worker:", e.message));
}
window.addEventListener("offline", () => toast("Você está offline. O conteúdo já visitado continua disponível."));
window.addEventListener("online", () => toast("Conexão restabelecida"));

// ---------- início ----------
function renderAll() { renderCatalog(); renderTracks(CATALOG); renderLabs(CATALOG); renderProgress(CATALOG); }
window.addEventListener("storage", (e) => { if (CATALOG && e.key && e.key !== P.KEY) renderAll(); });
syncThemeUI();
observe();
loadCatalog().then((cat) => {
  CATALOG = cat;
  initFilters(cat);
  renderCounts(cat);
  renderAll();
}).catch((err) => {
  console.error("[hub]", err);
  $("#resultCount").textContent = "Não foi possível carregar o catálogo.";
  cardsEl.innerHTML = '<p class="empty">Não foi possível carregar o catálogo agora. O simulado disponível continua acessível: <a href="ai-200/">AI-200</a>.</p>';
});

// Funções puras do hub (sem DOM), testadas em tests/lib.test.mjs.

const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ESC[c]);

export const LEVEL_ORDER = { Fundamentals: 0, Associate: 1, Specialty: 2, Expert: 3, Business: 4 };

const norm = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function filterCerts(list, { q = "", tech = "", area = "", level = "", status = "" } = {}) {
  const terms = norm(q).split(/\s+/).filter(Boolean);
  return list.filter((c) => {
    if (tech && !c.tech.includes(tech)) return false;
    if (area && c.area !== area) return false;
    if (level && c.level !== level) return false;
    if (status && c.status !== status) return false;
    if (!terms.length) return true;
    const hay = norm([c.code, c.code.replace("-", ""), c.title, c.exam || "", c.areaName, c.level, c.description || "", ...c.tech].join(" "));
    return terms.every((t) => hay.includes(t));
  });
}

export function sortCerts(list, sort = "relevance") {
  const byCode = (a, b) => a.code.localeCompare(b.code, "en", { numeric: true });
  const byLevel = (a, b) => (LEVEL_ORDER[a.level] ?? 9) - (LEVEL_ORDER[b.level] ?? 9) || byCode(a, b);
  const cmp = {
    code: byCode,
    title: (a, b) => a.title.localeCompare(b.title, "en"),
    level: byLevel,
    relevance: (a, b) => (a.status === "available" ? 0 : 1) - (b.status === "available" ? 0 : 1) || (b.isNew - a.isNew) || byLevel(a, b),
  }[sort] || byCode;
  return [...list].sort(cmp);
}

const countTrue = (o) => (o && typeof o === "object" ? Object.values(o).filter(Boolean).length : 0);

// Lê o estado salvo pelo motor do simulado (chave storageKey, formato do ai200-estudo-v1).
export function readProgress(cert, storage) {
  let s = {};
  try { s = JSON.parse(storage.getItem(cert.storageKey) || "{}") || {}; } catch { s = {}; }
  const planTasks = cert.stats?.planTasks || 0;
  const tasksDone = Math.min(countTrue(s.tasks), planTasks);
  const history = Array.isArray(s.history) ? s.history.filter((h) => h && typeof h.pct === "number") : [];
  const best = s.best && typeof s.best === "object" ? Object.values(s.best).filter((v) => typeof v === "number") : [];
  const labsDone = s.labs && typeof s.labs === "object" ? Object.keys(s.labs).filter((k) => s.labs[k]) : [];
  const out = {
    tasksDone,
    planPct: planTasks ? Math.round((tasksDone / planTasks) * 100) : 0,
    exams: history.length,
    lastExam: history[0] || null,
    bestPct: best.length ? Math.max(...best) : null,
    wrong: Array.isArray(s.wrong) ? s.wrong.length : 0,
    labsDone,
    domainsStudied: countTrue(s.studied),
    bookmarks: countTrue(s.bm),
  };
  out.started = !!(tasksDone || out.exams || labsDone.length || out.domainsStudied || out.bookmarks || out.wrong);
  return out;
}

export const BACKUP_FORMAT = "mslh-backup";

export function buildBackup(keys, storage, now = new Date()) {
  const items = {};
  for (const k of keys) { const v = storage.getItem(k); if (v !== null) items[k] = v; }
  return { format: BACKUP_FORMAT, version: 1, exportedAt: now.toISOString(), items };
}

// Aceita só chaves conhecidas com JSON válido: o arquivo vem do usuário, não é confiável.
export function validateBackup(data, allowedKeys) {
  if (!data || data.format !== BACKUP_FORMAT || data.version !== 1) throw new Error("formato não reconhecido");
  if (!data.items || typeof data.items !== "object") throw new Error("sem dados");
  if (Number.isNaN(Date.parse(data.exportedAt))) throw new Error("data de exportação inválida");
  const items = {};
  for (const [k, v] of Object.entries(data.items)) {
    if (!allowedKeys.includes(k)) continue;
    if (typeof v !== "string" || v.length > 2_000_000) throw new Error(`valor inválido em ${k}`);
    try { JSON.parse(v); } catch { if (k !== "mslh-view-v1") throw new Error(`JSON inválido em ${k}`); }
    items[k] = v;
  }
  if (!Object.keys(items).length) throw new Error("nenhum dado reconhecido");
  return { ...data, items };
}

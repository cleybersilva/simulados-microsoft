// Gera data/catalog.json a partir do pôster oficial (catalog-source.mjs) e dos dados reais de cada simulado.
// Uso: node scripts/sync-catalog.mjs          (grava)
//      node scripts/sync-catalog.mjs --check  (falha se o arquivo estiver desatualizado; usado no CI)
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { POSTER, ROWS } from "./catalog-source.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const AREAS = { "cloud-ai": "Cloud & AI Platforms", "business-solutions": "AI Business Solutions", security: "Security" };
const TYPES = { fundamentals: "Fundamentals", role: "Role-based", specialty: "Specialty", business: "Business" };
const TECH = {
  azure: "Azure", ai: "Inteligência Artificial", data: "Dados", fabric: "Microsoft Fabric", devops: "DevOps",
  security: "Segurança", m365: "Microsoft 365", "power-platform": "Power Platform", dynamics: "Dynamics 365",
  github: "GitHub", windows: "Windows",
};

// Simulados implementados: pasta com src/data.js no formato do motor atual.
const IMPLEMENTED = {
  "AI-200": {
    path: "ai-200/",
    storageKey: "ai200-estudo-v1",
    exam: "Developing AI Cloud Solutions on Azure",
    description: "Containers, dados para IA (Cosmos DB, PostgreSQL com pgvector, Redis), mensageria, Functions, identidade e observabilidade. Substitui o AZ-204.",
    simulados: 3, // o motor divide o banco em 3 simulados (round-robin)
  },
};
// Demais exames: cada pasta <slug>/src/meta.json gerada por scripts/build-exams.mjs.
for (const e of readdirSync(root, { withFileTypes: true })) {
  const f = `${root}${e.name}/src/meta.json`;
  // só pacote completo e já gerado (index.html): rascunho em andamento fica fora do catálogo
  if (!e.isDirectory() || e.name === "ai-200" || !existsSync(f) || !existsSync(`${root}${e.name}/index.html`)) continue;
  const m = JSON.parse(readFileSync(f, "utf8"));
  IMPLEMENTED[m.code] = { path: `${e.name}/`, storageKey: `${e.name.replace(/-/g, "")}-estudo-v1`, exam: m.exam, description: m.description, simulados: 3 };
}

export function loadSimData(dir) {
  const code = readFileSync(`${root}${dir}src/data.js`, "utf8");
  const ctx = {};
  vm.runInNewContext(code + "\n;this.__d={DN,PLAN,Q,LABS,WEIGHT,GO,LINK,DLINK,MSMOD,MAPMS};", ctx);
  return ctx.__d;
}

export function statsFor(d, simulados) {
  const days = d.PLAN.filter((p) => /^Dia\b/.test(p.label)).length;
  const planTasks = d.PLAN.reduce((n, p) => n + (p.tasks ? p.tasks.length : 0), 0);
  const labMinutes = d.LABS.reduce((n, l) => n + (l.min || 0), 0);
  return {
    questions: d.Q.length,
    labs: d.LABS.length,
    simulados,
    planDays: days,
    planTasks,
    labHours: Math.round(labMinutes / 60),
    domains: Object.keys(d.DN).map((k) => ({ id: k, name: d.DN[k], questions: d.Q.filter((q) => q.d === k).length })),
    labList: d.LABS.map((l) => ({ id: l.id, title: l.t, minutes: l.min, domain: l.d, cost: l.req })),
  };
}

function levelOf(title, type) {
  if (type === "fundamentals") return "Fundamentals";
  if (type === "business") return "Business";
  if (/Expert$/.test(title)) return "Expert";
  if (/Associate$/.test(title)) return "Associate";
  return "Specialty";
}

export function build() {
  const certs = ROWS.map(([code, title, area, type, tech, flags]) => {
    const impl = IMPLEMENTED[code];
    const c = {
      code, title, area, areaName: AREAS[area], type, typeName: TYPES[type], level: levelOf(title, type),
      tech, issuer: flags.includes("G") ? "github" : flags.includes("B") ? "microsoft-business" : "microsoft-technical",
      isNew: flags.includes("N"), expert: flags.includes("E"), prerequisite: flags.includes("P"),
      guide: `https://learn.microsoft.com/credentials/certifications/resources/study-guides/${code.toLowerCase()}`,
      status: impl ? "available" : "soon",
    };
    if (impl) Object.assign(c, impl, { stats: statsFor(loadSimData(impl.path), impl.simulados) });
    return c;
  });
  return { version: 1, poster: POSTER, areas: AREAS, types: TYPES, tech: TECH, certifications: certs };
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  const file = `${root}data/catalog.json`;
  const next = JSON.stringify(build(), null, 1) + "\n";
  if (process.argv.includes("--check")) {
    let cur = "";
    try { cur = readFileSync(file, "utf8"); } catch {}
    if (cur.replace(/\r\n/g, "\n") !== next) { console.error("data/catalog.json desatualizado: rode node scripts/sync-catalog.mjs"); process.exit(1); }
    console.log("catalog.json em dia");
  } else {
    writeFileSync(file, next);
    console.log(`catalog.json: ${ROWS.length} certificações`);
  }
}

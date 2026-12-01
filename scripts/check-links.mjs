// Verifica links internos (arquivos e âncoras) de todas as páginas. Com --external, testa também os links https (HEAD/GET).
import { readFileSync, existsSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { examDirs } from "./build-exams.mjs";
import { loadSimData } from "./sync-catalog.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const EXAMS = ["ai-200", ...examDirs()];
const PAGES = ["index.html", "404.html", ...EXAMS.map((e) => `${e}/index.html`)];
const BASE = "/simulados-microsoft/";
const errors = [];
const external = new Set();

function ids(html) { return new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])); }
// âncoras de rota do motor do simulado (#plano, #d1...) e da Central de acessibilidade
const VIEWS = ["plano", "simulados", "pegadinhas", "marcadores", "relatos", "laboratorios"];
const ROUTES = { "index.html": ["acessibilidade"] };
for (const e of EXAMS) ROUTES[`${e}/index.html`] = [...VIEWS, ...Object.keys(loadSimData(`${e}/`).DN)];

for (const page of PAGES) {
  const html = readFileSync(join(root, page), "utf8");
  const own = ids(html);
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    let url = m[1];
    if (/^(mailto:|data:|javascript:)/.test(url) || url.includes("'+") || url.includes("${")) continue;
    if (/^https?:\/\//.test(url)) {
      if (url.startsWith("https://cleybersilva.github.io" + BASE)) url = url.slice("https://cleybersilva.github.io".length);
      else { external.add(url.replace(/&amp;/g, "&")); continue; }
    }
    const [path, hash] = url.split("?")[0].split("#").length > 1 ? [url.split("#")[0].split("?")[0], url.split("#")[1]] : [url.split("?")[0], undefined];
    let file;
    if (!path) file = join(root, page);
    else if (path.startsWith(BASE)) file = join(root, path.slice(BASE.length));
    else if (path.startsWith("/")) { errors.push(`${page}: caminho absoluto fora da base: ${url}`); continue; }
    else file = resolve(dirname(join(root, page)), path);
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
    if (!existsSync(file)) { errors.push(`${page}: link quebrado ${url}`); continue; }
    if (hash && /\.html$/.test(file)) {
      const rel = file.slice(root.length).split("\\").join("/");
      const targetIds = file === join(root, page) ? own : ids(readFileSync(file, "utf8"));
      if (!targetIds.has(hash) && !(ROUTES[rel] || []).includes(hash)) errors.push(`${page}: âncora inexistente ${url}`);
    }
  }
}

if (process.argv.includes("--external")) {
  // preconnect de fontes não é página; guias oficiais do catálogo entram na verificação
  for (const u of [...external]) if (/^https:\/\/fonts\.(googleapis|gstatic)\.com\/?$/.test(u)) external.delete(u);
  for (const c of JSON.parse(readFileSync(join(root, "data/catalog.json"), "utf8")).certifications) external.add(c.guide);
  const bad = [];
  await Promise.all([...external].map(async (u) => {
    try {
      let r = await fetch(u, { method: "HEAD", redirect: "follow" });
      if (r.status >= 400) r = await fetch(u, { redirect: "follow" });
      if (r.status >= 400) bad.push(`${r.status} ${u}`);
    } catch (e) { bad.push(`erro ${u} (${e.message})`); }
  }));
  if (bad.length) console.warn(`links externos com problema (${bad.length}):\n- ` + bad.join("\n- "));
  else console.log(`${external.size} links externos ok`);
}

if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`links internos ok em ${PAGES.length} páginas` + (process.argv.includes("--external") ? "" : ` (${external.size} externos não verificados: use --external)`));

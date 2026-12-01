// Valida o catálogo e a integridade do banco de questões e dos labs de cada simulado disponível.
// Falha (exit 1) com a lista de problemas. Usado no CI antes do deploy.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { loadSimData } from "./sync-catalog.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const errors = [];
const err = (m) => errors.push(m);
const cat = JSON.parse(readFileSync(`${root}data/catalog.json`, "utf8"));

const codes = new Set();
for (const c of cat.certifications) {
  const where = `catálogo ${c.code}`;
  if (!/^[A-Z]{2}-\d{3}$/.test(c.code)) err(`${where}: código fora do padrão`);
  if (codes.has(c.code)) err(`${where}: código duplicado`);
  codes.add(c.code);
  for (const k of ["title", "area", "type", "level", "guide", "status"]) if (!c[k]) err(`${where}: campo ${k} vazio`);
  if (!cat.areas[c.area]) err(`${where}: área desconhecida ${c.area}`);
  if (!Array.isArray(c.tech) || !c.tech.length || c.tech.some((t) => !cat.tech[t])) err(`${where}: tecnologia desconhecida`);
  if (!/^https:\/\/learn\.microsoft\.com\//.test(c.guide)) err(`${where}: guia fora do Microsoft Learn`);
  if (!["available", "soon"].includes(c.status)) err(`${where}: status inválido`);
  if (c.status === "available") {
    if (!c.path || !c.storageKey || !c.stats) { err(`${where}: disponível sem path, storageKey ou stats`); continue; }
    checkSim(c);
  } else if (c.stats || c.path) err(`${where}: "Em breve" não pode ter questões ou caminho`);
}

function checkSim(c) {
  const d = loadSimData(c.path);
  const doms = new Set(Object.keys(d.DN));
  const ids = new Set();
  d.Q.forEach((q, i) => {
    const w = `${c.code} questão ${q.id || "#" + i}`;
    if (!q.id || ids.has(q.id)) err(`${w}: id ausente ou duplicado`);
    ids.add(q.id);
    if (!doms.has(q.d)) err(`${w}: domínio ${q.d} inexistente`);
    if (typeof q.p !== "string" || q.p.trim().length < 15) err(`${w}: enunciado curto demais`);
    if (!Array.isArray(q.o) || q.o.length !== 4) err(`${w}: precisa de 4 alternativas`);
    else {
      if (new Set(q.o.map((o) => o.trim().toLowerCase())).size !== 4) err(`${w}: alternativas repetidas`);
      if (q.o.some((o) => !String(o).trim())) err(`${w}: alternativa vazia`);
    }
    if (!Number.isInteger(q.c) || q.c < 0 || q.c > 3) err(`${w}: gabarito fora de 0..3`);
    if (typeof q.e !== "string" || q.e.trim().length < 20) err(`${w}: explicação ausente`);
  });
  if (d.Q.length !== c.stats.questions) err(`${c.code}: catálogo diz ${c.stats.questions} questões, banco tem ${d.Q.length}`);
  const labIds = new Set();
  d.LABS.forEach((l) => {
    const w = `${c.code} ${l.id}`;
    if (labIds.has(l.id)) err(`${w}: id duplicado`);
    labIds.add(l.id);
    if (l.d !== "d0" && !doms.has(l.d)) err(`${w}: domínio ${l.d} inexistente`);
    if (!l.t || !l.goal || !Array.isArray(l.steps) || !l.steps.length) err(`${w}: título, objetivo ou passos ausentes`);
    if (!(l.min > 0)) err(`${w}: duração inválida`);
  });
  for (const [dom, n] of Object.entries(d.WEIGHT)) if (!doms.has(dom) || !(n > 0)) err(`${c.code}: peso inválido para ${dom}`);
}

if (errors.length) { console.error(`${errors.length} problema(s) nos dados:\n- ` + errors.join("\n- ")); process.exit(1); }
const av = cat.certifications.filter((c) => c.status === "available");
console.log(`dados ok: ${cat.certifications.length} certificações, ${av.length} disponível(is), ${av.reduce((n, c) => n + c.stats.questions, 0)} questões`);

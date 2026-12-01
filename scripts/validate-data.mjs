// Valida o catálogo e a integridade do banco de questões e dos labs de cada simulado disponível.
// Falha (exit 1) com a lista de problemas. Usado no CI antes do deploy.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { loadSimData } from "./sync-catalog.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const errors = [];
const err = (m) => errors.push(m);
const cat = JSON.parse(readFileSync(`${root}data/catalog.json`, "utf8"));

// --exam <slug>: valida só um pacote (sem depender do catálogo); usado ao criar um simulado novo
const ei = process.argv.indexOf("--exam");
const only = ei > 0 ? process.argv[ei + 1] : null;
if (only) {
  const meta = JSON.parse(readFileSync(`${root}${only}/src/meta.json`, "utf8"));
  const d0 = loadSimData(`${only}/`);
  if (!cat.certifications.some((c) => c.code === meta.code)) err(`${meta.code} não está no catálogo oficial`);
  for (const k of ["code", "title", "exam", "description"]) if (!meta[k]) err(`meta.json sem ${k}`);
  checkSim({ code: meta.code, path: `${only}/`, stats: { questions: d0.Q.length } });
  if (errors.length) { console.error(`${errors.length} problema(s):\n- ` + errors.join("\n- ")); process.exit(1); }
  const n = {}; d0.Q.forEach((q) => (n[q.d] = (n[q.d] || 0) + 1));
  console.log(`${meta.code} ok: ${d0.Q.length} questões ${JSON.stringify(n)}, ${d0.LABS.length} labs, ${d0.PLAN.length} etapas no plano`);
  process.exit(0);
}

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
  checkStructure(c, d);
}

// Coerência entre data.js e body.html: o motor quebra em silêncio se um alvo não existir.
function checkStructure(c, d) {
  const body = readFileSync(`${root}${c.path}src/body.html`, "utf8");
  const ids = new Set([...body.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const doms = Object.keys(d.DN);
  const w = (m) => err(`${c.code}: ${m}`);
  for (const k of doms) {
    if (!body.includes(`data-view="${k}"`)) w(`body sem seção data-view="${k}"`);
    if (!body.includes(`data-quiz="${k}"`)) w(`body sem botão data-quiz="${k}"`);
    if (!body.includes(`data-nav="${k}"`)) w(`body sem link data-nav="${k}"`);
    if (!ids.has(`${k}-peg`)) w(`body sem âncora ${k}-peg`);
    if (!d.Q.some((q) => q.d === k)) w(`domínio ${k} sem questões`);
    if (!(d.WEIGHT[k] > 0)) w(`domínio ${k} sem peso`);
    if (!d.LINK[d.DLINK[k]]) w(`DLINK.${k} não aponta para LINK`);
  }
  for (const v of ["plano", "simulados", "pegadinhas", "laboratorios", "marcadores", "relatos"])
    if (!body.includes(`data-view="${v}"`)) w(`body sem seção data-view="${v}"`);
  for (const id of ["chooser", "quiz", "days", "lablist", "modlist", "history", "domsel"]) if (!ids.has(id)) w(`body sem #${id}`);
  const opts = (body.match(/<select id="domsel"[\s\S]*?<\/select>/) || [""])[0].match(/<option/g) || [];
  if (opts.length !== doms.length) w(`#domsel tem ${opts.length} opções para ${doms.length} domínios`);
  const tgt = (t) => !t || d.GO[t] || /^d\dq$/.test(t) || ids.has(t);
  const tids = new Set();
  d.PLAN.forEach((p) => (p.tasks || []).forEach(([id, , t]) => {
    if (!tgt(t)) w(`tarefa ${id} aponta para "${t}" inexistente`);
    if (tids.has(id)) w(`tarefa ${id} duplicada`);
    tids.add(id);
  }));
  d.LABS.forEach((l) => (l.tp || []).forEach((t) => { if (!ids.has(t)) w(`${l.id} aponta para tópico ${t} inexistente`); }));
  d.LABS.forEach((l) => (l.ms || []).forEach((m) => { if (!d.MSMOD[m]) w(`${l.id} cita marcador ${m} inexistente`); }));
  d.Q.forEach((q) => { if (q.r && !d.LINK[q.r]) w(`questão ${q.id} cita link ${q.r} inexistente`); });
  for (const [k, v] of Object.entries(d.LINK)) if (!/^https:\/\/(learn\.microsoft\.com|docs\.github\.com|aka\.ms)\//.test(v[1])) w(`LINK.${k} fora das fontes oficiais`);
  // ">—<" é o placar vazio do motor; travessão em texto é proibido (padrão de escrita do projeto)
  if (/—/.test(body.replace(/>—</g, "")) || d.Q.some((q) => /—/.test(q.p + q.e + q.o.join("")))) w("contém travessão (—)");
}

if (errors.length) { console.error(`${errors.length} problema(s) nos dados:\n- ` + errors.join("\n- ")); process.exit(1); }
const av = cat.certifications.filter((c) => c.status === "available");
console.log(`dados ok: ${cat.certifications.length} certificações, ${av.length} disponível(is), ${av.reduce((n, c) => n + c.stats.questions, 0)} questões`);

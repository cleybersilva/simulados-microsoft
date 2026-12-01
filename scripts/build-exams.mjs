// Gera <slug>/index.html de cada exame a partir de <slug>/src/{meta.json,data.js,body.html},
// usando como molde o ai-200/index.html (motor, CSS, tema e acessibilidade já validados).
// Uso: node scripts/build-exams.mjs           (gera todos)
//      node scripts/build-exams.mjs az-900    (só um)
//      node scripts/build-exams.mjs --check   (falha se algum index.html estiver desatualizado)
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { loadSimData } from "./sync-catalog.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const read = (p) => readFileSync(root + p, "utf8").replace(/\r\n/g, "\n");
const BASE = "https://cleybersilva.github.io/simulados-microsoft/";

// Exames gerados por este script: toda pasta com src/meta.json (o AI-200 tem build próprio e é o molde).
export function examDirs() {
  return readdirSync(root, { withFileTypes: true })
    .filter((e) => e.isDirectory() && e.name !== "ai-200" && existsSync(`${root}${e.name}/src/meta.json`) && existsSync(`${root}${e.name}/src/body.html`))
    .map((e) => e.name)
    .filter((n) => JSON.parse(readFileSync(`${root}${n}/src/meta.json`, "utf8")).published === true) // rascunhos ficam de fora
    .sort();
}

function template() {
  const page = read("ai-200/index.html"), body = read("ai-200/src/body.html"), data = read("ai-200/src/data.js");
  const i = page.indexOf(body), j = page.indexOf(data);
  if (i < 0 || j < 0 || j < i) throw new Error("molde ai-200/index.html não contém body.html e data.js literais: rode o build do AI-200");
  return { head: page.slice(0, i), mid: page.slice(i + body.length, j), tail: page.slice(j + data.length) };
}

function replaceOnce(text, re, value, what) {
  if (!re.test(text)) throw new Error(`molde: trecho não encontrado (${what})`);
  return text.replace(re, value);
}

const attr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export function buildExam(slug, T = template()) {
  const meta = JSON.parse(read(`${slug}/src/meta.json`));
  const d = loadSimData(`${slug}/`);
  const days = d.PLAN.filter((p) => /^Dia\b/.test(p.label)).length;
  const code = meta.code, url = `${BASE}${slug}/`;
  const desc = `Simulado gratuito para o exame ${code} (${meta.title}): plano de ${days} dias, ${d.Q.length} questões comentadas em modo treino e prova, ${d.LABS.length} laboratórios e pegadinhas. Material independente, em português.`;

  let head = T.head;
  head = replaceOnce(head, /<title>[^<]*<\/title>/, `<title>${code} em ${days} dias · Simulado e plano de estudo · Microsoft Certification Learning Hub</title>`, "title");
  head = replaceOnce(head, /<meta name="description" content="[^"]*">/, `<meta name="description" content="${attr(desc)}">`, "description");
  head = replaceOnce(head, /<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`, "canonical");
  head = replaceOnce(head, /<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="Simulado ${code} · Microsoft Certification Learning Hub">`, "og:title");
  head = replaceOnce(head, /<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="Plano de ${days} dias, ${d.Q.length} questões, ${d.LABS.length} labs. Gratuito e em português.">`, "og:description");
  head = replaceOnce(head, /<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`, "og:url");

  const key = slug.replace(/-/g, "");
  let mid = T.mid;
  mid = replaceOnce(mid, /var KEY="ai200-estudo-v1";/, `var KEY="${key}-estudo-v1";`, "KEY");
  let tail = T.tail;
  tail = replaceOnce(tail, /"todos os 10 dias concluídos"/, `"todos os ${days} dias concluídos"`, "dias concluídos");
  tail = replaceOnce(tail, /"de 10 · "/, `"de ${days} · "`, "de N dias");
  tail = replaceOnce(tail, /doc\("ai200"\)/, `doc("${key}")`, "doc sync");

  return head + read(`${slug}/src/body.html`) + mid + read(`${slug}/src/data.js`) + tail;
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  const args = process.argv.slice(2), check = args.includes("--check");
  const only = args.filter((a) => !a.startsWith("--"));
  const T = template();
  let stale = 0;
  for (const slug of only.length ? only : examDirs()) {
    const out = buildExam(slug, T), file = `${root}${slug}/index.html`;
    if (check) {
      const cur = existsSync(file) ? readFileSync(file, "utf8").replace(/\r\n/g, "\n") : "";
      if (cur !== out) { console.error(`${slug}/index.html desatualizado`); stale++; }
    } else { writeFileSync(file, out); console.log(`${slug}/index.html ${out.length} bytes`); }
  }
  if (stale) { console.error("rode: node scripts/build-exams.mjs"); process.exit(1); }
  if (check) console.log("páginas dos exames em dia");
}

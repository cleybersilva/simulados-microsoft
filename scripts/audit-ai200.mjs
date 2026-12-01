// Auditoria avulsa (não bloqueia o CI): violações axe no simulado AI-200 legado, em várias telas.
import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const b = await chromium.launch(); const p = await (await b.newContext()).newPage();
const out = {};
for (const h of ["plano", "d1", "simulados", "laboratorios"]) {
  await p.goto(`http://localhost:4175/simulados-microsoft/ai-200/#${h}`); await p.waitForTimeout(300);
  const r = await new AxeBuilder({ page: p }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  for (const v of r.violations) (out[v.id] ||= []).push(`#${h}: ` + v.nodes.map((n) => n.target.join(" ") + (n.any[0]?.message ? " :: " + n.any[0].message.slice(0, 90) : "")).join(" | "));
}
console.log(JSON.stringify(out, null, 1)); await b.close();

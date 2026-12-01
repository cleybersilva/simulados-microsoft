import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";

// Fumaça em todos os simulados gerados: abre, mostra o plano, cada domínio tem teoria e o simulado começa.
const CAT = JSON.parse(readFileSync(new URL("../data/catalog.json", import.meta.url), "utf8"));
const EXAMS = CAT.certifications.filter((c) => c.status === "available");

for (const c of EXAMS) {
  test(`${c.code}: abre, navega pelos domínios e inicia simulado sem erros`, async ({ page }, info) => {
    test.skip(info.project.name === "mobile" && c.code !== "AI-200", "fumaça só no desktop; celular é coberto pelo AI-200 e pelo teste responsivo");
    const errs = [];
    page.on("pageerror", (e) => errs.push(e.message));
    await page.goto(c.path);
    await expect(page.locator("#days .day, #days > *").first()).toBeVisible();
    for (const d of c.stats.domains) {
      await page.goto(`${c.path}#${d.id}`);
      await expect(page.locator(`[data-view="${d.id}"]`)).toBeVisible();
    }
    await page.goto(`${c.path}#simulados`);
    await page.locator('[data-start="v"][data-ver="0"]').click();
    await expect(page.locator(".qtext").first()).toBeVisible();
    await expect(page.locator(".opt")).toHaveCount(4);
    expect(errs).toEqual([]);
  });
}

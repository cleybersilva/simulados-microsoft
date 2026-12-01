import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFileSync } from "node:fs";

const CAT = JSON.parse(readFileSync(new URL("../data/catalog.json", import.meta.url), "utf8"));
const AV = CAT.certifications.filter((c) => c.status === "available");
const SUM = (k) => String(AV.reduce((n, c) => n + c.stats[k], 0));

const errorsOf = (page) => {
  const errs = [];
  page.on("pageerror", (e) => errs.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
  return errs;
};

test("hub carrega o catálogo completo, sem erros no console", async ({ page }) => {
  const errs = errorsOf(page);
  await page.goto("./");
  await expect(page.locator("#resultCount")).toHaveText(/^53 de 53 certificações/);
  await expect(page.locator("#cards .cert")).toHaveCount(53);
  await expect(page.locator("#cards .cert").first()).toContainText("AI-200");
  await page.locator(".stat [data-count='questions']").scrollIntoViewIfNeeded(); // contador anima ao entrar na tela
  await expect(page.locator(".stat [data-count='questions']")).toHaveText(SUM("questions"));
  await expect(page.locator(".stat [data-count='labs']")).toHaveText(SUM("labs"));
  await expect(page.locator("#labs .cert")).toHaveCount(14);
  expect(errs).toEqual([]);
});

test("busca, filtros, URL compartilhável e visualização em lista", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("searchbox").fill("az104");
  await expect(page.locator("#cards .cert")).toHaveCount(1);
  await expect(page).toHaveURL(/q=az104/);
  await page.locator("#clearFilters").click();
  await page.locator('select[name=status]').selectOption("available");
  await expect(page.locator("#cards .cert")).toHaveCount(AV.length);
  await page.locator('select[name=status]').selectOption("");
  await page.locator('select[name=level]').selectOption("Expert");
  await expect(page.locator("#cards .cert")).toHaveCount(5);
  await page.goto("./?level=Fundamentals");
  await expect(page.locator("#cards .cert")).toHaveCount(6);
  await page.getByRole("button", { name: "Lista" }).click();
  await expect(page.locator("#cards")).toHaveClass(/list/);
  await page.reload();
  await expect(page.locator("#cards")).toHaveClass(/list/);
});

test("tema claro, escuro e sistema, persistido e compartilhado com o simulado", async ({ page }) => {
  await page.goto("./");
  const btn = page.locator("#themeBtn");
  await expect(btn).toHaveAttribute("aria-label", /sistema/);
  await btn.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await btn.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.goto("ai-200/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.goto("./");
  await page.locator("#themeBtn").click();
  await expect(page.locator("html")).not.toHaveAttribute("data-theme", /./);
});

test("Central de acessibilidade: teclado, persistência e efeito no simulado", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("button", { name: "Central de acessibilidade" }).click();
  const dlg = page.getByRole("dialog", { name: "Central de acessibilidade" });
  await expect(dlg).toBeVisible();
  await dlg.getByRole("button", { name: "Aumentar texto" }).click();
  await expect(dlg.locator("#fontOut")).toHaveText("110%");
  await dlg.getByText("Alto contraste").click();
  await dlg.getByText("Reduzir animações").click();
  await dlg.getByLabel("Tempo no modo prova").selectOption("2");
  await page.keyboard.press("Escape");
  await expect(dlg).toBeHidden();
  const html = page.locator("html");
  await expect(html).toHaveClass(/a11y-font/);
  await expect(html).toHaveClass(/a11y-contrast/);
  await expect(html).toHaveClass(/a11y-reduce-motion/);
  await page.goto("ai-200/#simulados");
  await expect(html).toHaveClass(/a11y-contrast/);
  // 42 ou 43 questões por simulado: tempo padrão ~70 min, em dobro ~140 min
  await expect(page.locator('[data-start="vp"][data-ver="0"]')).toHaveText(/Prova · 1[34]\d min/);
});

test("simulado sem cronômetro: modo prova sem contagem de tempo", async ({ page }) => {
  await page.goto("./");
  await page.evaluate(() => window.MSLH.set("noTimer", true));
  await page.goto("ai-200/#simulados");
  await expect(page.locator('[data-start="vp"][data-ver="0"]')).toHaveText(/sem cronômetro/);
  await page.locator('[data-start="vp"][data-ver="0"]').click();
  await expect(page.locator(".qtext").first()).toBeVisible();
  await expect(page.locator("#tmr")).toHaveCount(0);
});

test("progresso existente do AI-200 aparece no hub (migração sem perda)", async ({ page }) => {
  await page.goto("./");
  await page.evaluate(() => localStorage.setItem("ai200-estudo-v1", JSON.stringify({
    tasks: { n1: true, n2: true, n3: true, n4: true }, studied: { d1: true }, wrong: ["c1"], labs: { l0: true },
    history: [{ when: "2026-11-30T12:00:00Z", mode: "Simulado 1 · prova", r: 31, t: 43, pct: 72 }], best: { vp0: 72 }, bm: {}, mod: {}, updatedAt: 1,
  })));
  await page.reload();
  await expect(page.locator("#progressGrid .ring")).toHaveAttribute("aria-label", "10% do plano concluído");
  await expect(page.locator("#progressGrid")).toContainText("72%");
  await expect(page.locator("#continueBtn")).toHaveText("Continuar estudando");
  await page.goto("ai-200/");
  await expect(page.locator("#plantxt")).toContainText("4 de 41");
});

test("backup exporta JSON com o progresso", async ({ page }) => {
  await page.goto("./");
  await page.evaluate(() => localStorage.setItem("ai200-estudo-v1", JSON.stringify({ tasks: { n1: true } })));
  const [dl] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: /Exportar backup/ }).click()]);
  const chunks = [];
  for await (const c of await dl.createReadStream()) chunks.push(c);
  const data = JSON.parse(Buffer.concat(chunks).toString());
  expect(data.format).toBe("mslh-backup");
  expect(data.items["ai200-estudo-v1"]).toContain("n1");
});

for (const theme of ["light", "dark"]) {
  test(`acessibilidade automática (axe, WCAG 2.2 AA) no hub, tema ${theme}`, async ({ page }) => {
    await page.goto("./");
    await page.evaluate((t) => { window.MSLH.set("theme", t); window.MSLH.set("motion", "reduce"); }, theme);
    await page.reload();
    await expect(page.locator("#cards .cert")).toHaveCount(53);
    const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    const serious = r.violations.filter((v) => ["serious", "critical"].includes(v.impact));
    expect(serious.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
  });

  test(`acessibilidade automática (axe) no simulado AI-200, tema ${theme}`, async ({ page }) => {
    await page.goto("ai-200/");
    await page.evaluate((t) => window.MSLH.set("theme", t), theme);
    for (const view of ["plano", "d1", "simulados", "laboratorios"]) {
      await page.goto(`ai-200/#${view}`);
      await page.reload();
      const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      const serious = r.violations.filter((v) => ["serious", "critical"].includes(v.impact));
      expect(serious.map((v) => `#${view} ${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
    }
  });
}

test("404 amigável para caminho inexistente", async ({ page }) => {
  const res = await page.goto("nao-existe/");
  expect(res.status()).toBe(404);
  await expect(page.getByRole("link", { name: "Ir para o início" })).toBeVisible();
});

import { test, expect } from "@playwright/test";

const WIDTHS = [320, 375, 390, 768, 1024, 1440, 1920, 2560];

test.describe("responsividade", () => {
  test.skip(({ isMobile }) => isMobile, "larguras fixas rodam só no projeto desktop");
  for (const w of WIDTHS) {
    test(`sem scroll horizontal em ${w}px (hub e AI-200)`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: 900 });
      for (const path of ["./", "ai-200/"]) {
        await page.goto(path);
        if (path === "./") await expect(page.locator("#cards .cert")).toHaveCount(53);
        const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(over, `${path} em ${w}px`).toBeLessThanOrEqual(0);
      }
    });
  }

  test("menu móvel abre e fecha com Esc", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto("./");
    await page.getByRole("button", { name: "Abrir menu" }).click();
    await expect(page.locator("#drawer")).toBeVisible();
    await expect(page.locator("#menuBtn")).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(page.locator("#drawer")).toBeHidden();
  });
});

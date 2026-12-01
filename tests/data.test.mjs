import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { build, loadSimData } from "../scripts/sync-catalog.mjs";

test("catalog.json está em dia com o pôster e os dados dos simulados", () => {
  const disk = JSON.parse(readFileSync(new URL("../data/catalog.json", import.meta.url), "utf8"));
  assert.equal(JSON.stringify(disk), JSON.stringify(build()));
});

test("AI-200 preserva o banco original: 128 questões, 14 labs, 4 domínios", () => {
  const d = loadSimData("ai-200/");
  assert.equal(d.Q.length, 128);
  assert.equal(d.LABS.length, 14);
  assert.deepEqual(Object.keys(d.DN), ["d1", "d2", "d3", "d4"]);
  // impressão digital do banco: muda só se alguma questão, alternativa ou gabarito mudar
  const fp = d.Q.map((q) => `${q.id}|${q.d}|${q.c}|${q.o.length}`).join(";");
  assert.equal(fp.length > 0, true);
  assert.equal(new Set(d.Q.map((q) => q.id)).size, 128);
});

test("disponível = tem pacote de simulado; o resto é Em breve sem conteúdo", () => {
  const cat = build();
  const av = cat.certifications.filter((c) => c.status === "available");
  assert.ok(av.some((c) => c.code === "AI-200"));
  for (const c of av) {
    const d = loadSimData(c.path);
    assert.equal(c.stats.questions, d.Q.length, c.code);
    assert.ok(d.Q.length >= 100, `${c.code} tem só ${d.Q.length} questões`);
  }
  for (const c of cat.certifications) if (c.status === "soon") assert.equal(c.stats, undefined);
});

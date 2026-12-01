import { test } from "node:test";
import assert from "node:assert/strict";
import { esc, filterCerts, sortCerts, readProgress, buildBackup, validateBackup } from "../assets/lib.js";

const mem = (o = {}) => ({ getItem: (k) => (k in o ? o[k] : null), setItem: (k, v) => { o[k] = String(v); } });
const C = [
  { code: "AZ-104", title: "Azure Administrator Associate", area: "cloud-ai", areaName: "Cloud & AI Platforms", level: "Associate", tech: ["azure"], status: "soon", isNew: false },
  { code: "AI-200", title: "Azure AI Cloud Developer Associate", area: "cloud-ai", areaName: "Cloud & AI Platforms", level: "Associate", tech: ["azure", "ai"], status: "available", isNew: true, description: "Containers e dados para IA" },
  { code: "SC-900", title: "Security, Compliance, and Identity Fundamentals", area: "security", areaName: "Security", level: "Fundamentals", tech: ["security"], status: "soon", isNew: false },
  { code: "AZ-305", title: "Azure Solutions Architect Expert", area: "cloud-ai", areaName: "Cloud & AI Platforms", level: "Expert", tech: ["azure"], status: "soon", isNew: false },
];

test("esc neutraliza HTML", () => {
  assert.equal(esc(`<img src=x onerror="a('b')">&`), "&lt;img src=x onerror=&quot;a(&#39;b&#39;)&quot;&gt;&amp;");
  assert.equal(esc(null), "");
});

test("busca por código sem hífen, nome e acento", () => {
  assert.deepEqual(filterCerts(C, { q: "az104" }).map((c) => c.code), ["AZ-104"]);
  assert.deepEqual(filterCerts(C, { q: "seguranca" }).map((c) => c.code), []); // título é em inglês
  assert.deepEqual(filterCerts(C, { q: "containers ia" }).map((c) => c.code), ["AI-200"]);
  assert.equal(filterCerts(C, { q: "  " }).length, 4);
});

test("filtros combinados", () => {
  assert.deepEqual(filterCerts(C, { tech: "azure", level: "Associate" }).map((c) => c.code).sort(), ["AI-200", "AZ-104"]);
  assert.deepEqual(filterCerts(C, { status: "available" }).map((c) => c.code), ["AI-200"]);
  assert.deepEqual(filterCerts(C, { area: "security" }).map((c) => c.code), ["SC-900"]);
});

test("ordenação", () => {
  assert.equal(sortCerts(C, "relevance")[0].code, "AI-200");
  assert.deepEqual(sortCerts(C, "level").map((c) => c.level), ["Fundamentals", "Associate", "Associate", "Expert"]);
  assert.deepEqual(sortCerts(C, "code").map((c) => c.code), ["AI-200", "AZ-104", "AZ-305", "SC-900"]);
  assert.equal(C[0].code, "AZ-104", "não altera a lista original");
});

test("progresso a partir do estado do motor", () => {
  const cert = { storageKey: "k", stats: { planTasks: 4 } };
  assert.equal(readProgress(cert, mem()).started, false);
  assert.equal(readProgress(cert, mem({ k: "{quebrado" })).planPct, 0);
  const st = { tasks: { a: true, b: true, c: false }, history: [{ when: "2026-12-01T10:00:00Z", mode: "Prova", r: 30, t: 42, pct: 71 }], best: { v1: 71, v2: 55 }, wrong: ["x", "y"], labs: { l0: true, l1: false }, studied: { d1: true }, bm: {} };
  const p = readProgress(cert, mem({ k: JSON.stringify(st) }));
  assert.deepEqual([p.tasksDone, p.planPct, p.exams, p.bestPct, p.wrong, p.labsDone, p.domainsStudied, p.started], [2, 50, 1, 71, 2, ["l0"], 1, true]);
  // mais tarefas marcadas do que o plano tem (plano encolheu): nunca passa de 100%
  const many = readProgress(cert, mem({ k: JSON.stringify({ tasks: { a: 1, b: 1, c: 1, d: 1, e: 1 } }) }));
  assert.equal(many.planPct, 100);
});

test("backup ida e volta, e rejeita chaves e formatos desconhecidos", () => {
  const store = mem({ a: '{"x":1}', b: '{"y":2}', other: "secret" });
  const bk = buildBackup(["a", "b", "missing"], store, new Date("2026-12-01T00:00:00Z"));
  assert.deepEqual(Object.keys(bk.items), ["a", "b"]);
  const ok = validateBackup(JSON.parse(JSON.stringify({ ...bk, items: { ...bk.items, evil: "{}" } })), ["a", "b"]);
  assert.deepEqual(Object.keys(ok.items), ["a", "b"]);
  assert.throws(() => validateBackup({ format: "x" }, ["a"]), /formato/);
  assert.throws(() => validateBackup({ ...bk, items: { a: "{nope" } }, ["a"]), /JSON inválido/);
  assert.throws(() => validateBackup({ ...bk, items: { z: "{}" } }, ["a"]), /nenhum dado/);
});

// Gera os PNGs (ícones do PWA e imagem de compartilhamento 1200x630) a partir de icons/icon.svg e de um modelo HTML.
// Uso: npm run images   (requer o Chromium do Playwright: npx playwright install chromium)
import { chromium } from "@playwright/test";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const svg = readFileSync(`${root}icons/icon.svg`, "utf8");
const cat = JSON.parse(readFileSync(`${root}data/catalog.json`, "utf8"));
const ai = cat.certifications.find((c) => c.code === "AI-200").stats;

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });

async function icon(size, file, pad = 0) {
  await page.setViewportSize({ width: size, height: size });
  const inner = size - pad * 2;
  await page.setContent(`<body style="margin:0;background:${pad ? "#0078D4" : "transparent"};display:grid;place-items:center;height:${size}px">
    <div style="width:${inner}px;height:${inner}px">${svg.replace("<svg ", `<svg width="${inner}" height="${inner}" `)}</div></body>`);
  await page.screenshot({ path: `${root}icons/${file}`, omitBackground: !pad });
}
await icon(180, "icon-180.png");
await icon(192, "icon-192.png");
await icon(512, "icon-512.png");
await icon(512, "icon-maskable-512.png", 72);

await page.setViewportSize({ width: 1200, height: 630 });
await page.setContent(`<body style="margin:0;width:1200px;height:630px;font-family:'Segoe UI',system-ui,sans-serif;color:#E6EDF7;
  background:radial-gradient(60% 70% at 10% 0%,rgba(0,120,212,.45),transparent 70%),radial-gradient(50% 60% at 95% 20%,rgba(139,92,246,.4),transparent 70%),#070B14;
  display:flex;flex-direction:column;justify-content:center;padding:0 80px;box-sizing:border-box;gap:22px">
  <div style="display:flex;align-items:center;gap:18px"><div style="width:72px;height:72px">${svg.replace("<svg ", '<svg width="72" height="72" ')}</div>
    <div style="font:600 26px/1.2 'Segoe UI';color:#94A3B8">Microsoft Certification Learning Hub</div></div>
  <div style="font:800 68px/1.05 'Segoe UI';letter-spacing:-2px">Sua próxima certificação<br><span style="background:linear-gradient(100deg,#38BDF8,#8B5CF6);-webkit-background-clip:text;color:transparent">começa aqui.</span></div>
  <div style="font:500 28px/1.4 'Segoe UI';color:#C3CEDD">Simulados, labs e trilhas gratuitos em português · ${ai.questions} questões · ${ai.labs} labs · AI-200</div>
  <div style="font:500 20px 'Cascadia Mono',Consolas,monospace;color:#94A3B8">Projeto independente, sem vínculo com a Microsoft</div></body>`);
await page.screenshot({ path: `${root}icons/og.png` });
await browser.close();
console.log("ícones e og.png gerados");

// Servidor estático que imita o GitHub Pages: tudo em /simulados-microsoft/, 404.html para caminhos inexistentes.
// Uso: node scripts/serve.mjs [porta]   (padrão 4173)
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const BASE = "/simulados-microsoft/";
const PORT = Number(process.argv[2] || process.env.PORT || 4173);
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml", ".png": "image/png", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8" };

async function resolve(urlPath) {
  const rel = decodeURIComponent(urlPath.slice(BASE.length));
  const file = normalize(join(root, rel));
  const base = root.endsWith(sep) ? root : root + sep;
  if (file !== root && !file.startsWith(base)) return null; // path traversal
  try {
    const s = await stat(file);
    if (s.isDirectory()) return (await stat(join(file, "index.html")).catch(() => null)) ? join(file, "index.html") : null;
    return file;
  } catch { return null; }
}

createServer(async (req, res) => {
  const path = new URL(req.url, "http://x").pathname;
  if (path === "/" || path === "/simulados-microsoft") { res.writeHead(301, { location: BASE }); return res.end(); }
  const file = path.startsWith(BASE) ? await resolve(path) : null;
  if (!file) {
    res.writeHead(404, { "content-type": TYPES[".html"] });
    return res.end(await readFile(join(root, "404.html")));
  }
  res.writeHead(200, { "content-type": TYPES[extname(file)] || "application/octet-stream", "cache-control": "no-cache" });
  res.end(await readFile(file));
}).listen(PORT, () => console.log(`Servindo em http://localhost:${PORT}${BASE}`));

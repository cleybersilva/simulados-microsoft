// Service worker do Learning Hub: offline depois da primeira visita, sem prender conteúdo velho.
// HTML, dados, CSS e JS: rede primeiro (cache só offline), para um deploy aparecer já na primeira visita. Ícones e imagens: cache com revalidação.
const VERSION = "mslh-2026-12-02-7";
const CORE = [
  "./", "index.html", "assets/hub.css?v=7", "assets/hub.js?v=7", "assets/lib.js", "assets/prefs.js",
  "data/catalog.json", "manifest.webmanifest", "icons/icon.svg", "ai-200/", "404.html",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return; // fontes e links externos: direto na rede
  const fresh = req.mode === "navigate" || /(\.(json|html|css|js|mjs)|\/)$/.test(url.pathname);
  e.respondWith(fresh ? networkFirst(req) : staleWhileRevalidate(req, e));
});

async function networkFirst(req) {
  const cache = await caches.open(VERSION);
  try {
    const res = await fetch(req);
    if (res.ok) cache.put(req, res.clone());
    return res;
  } catch {
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    if (req.mode === "navigate") return (await cache.match("404.html")) || Response.error();
    return Response.error();
  }
}

async function staleWhileRevalidate(req, e) {
  const cache = await caches.open(VERSION);
  const hit = await cache.match(req);
  const net = fetch(req).then((res) => { if (res.ok) cache.put(req, res.clone()); return res; }).catch(() => hit);
  if (hit) { e.waitUntil(net); return hit; }
  return net;
}

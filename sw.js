// Service worker: guarda todo en caché para que la app abra sin internet.
const VERSION = "mc-v2-4";
const CACHE = "montecarlo-" + VERSION;
const BASE = self.registration.scope;

self.addEventListener("install", (e) => {
  // Instalación ligera: solo lo imprescindible. El resto se precarga en segundo plano ("warm").
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["./", "index.html", "manifest.webmanifest"])));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("montecarlo-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function guardar(req, res) {
  if (res && (res.status === 200 || res.type === "opaque")) {
    try { await (await caches.open(CACHE)).put(req, res.clone()); } catch (_) {}
  }
  return res;
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || req.headers.has("range")) return;
  const url = new URL(req.url);
  if (!/^https?:$/.test(url.protocol)) return;
  const mismoOrigen = url.origin === self.location.origin;
  const inmutable = !mismoOrigen || url.pathname.includes("/stlite/");

  if (inmutable) {
    // CDN (Pyodide, paquetes) y archivos de stlite: primero caché.
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((r) => guardar(req, r))));
  } else {
    // Página y código de la app: primero red (para recibir cambios) y, sin internet, caché.
    e.respondWith(
      fetch(req).then((r) => guardar(req, r)).catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || caches.match("index.html")))
    );
  }
});

// Precarga en segundo plano de todos los archivos listados en precache.json.
self.addEventListener("message", (e) => {
  if (!e.data || e.data.type !== "warm") return;
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const lista = await (await fetch("precache.json", { cache: "no-store" })).json();
    let hechos = 0;
    const avisar = async (fin) => {
      for (const c of await self.clients.matchAll()) c.postMessage({ type: "warm-progress", hechos, total: lista.length, fin });
    };
    const cola = lista.slice();
    const worker = async () => {
      while (cola.length) {
        const ruta = cola.shift();
        const u = new URL(ruta, BASE).href;
        try {
          if (!(await cache.match(u))) { const r = await fetch(u); if (r.ok) await cache.put(u, r); }
        } catch (_) {}
        hechos++;
        if (hechos % 20 === 0) await avisar(false);
      }
    };
    await Promise.all([worker(), worker(), worker(), worker()]);
    await avisar(true);
  })());
});

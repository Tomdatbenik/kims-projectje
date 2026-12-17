/* DialyseMaat service worker: maakt de app installeerbaar en bruikbaar zonder internet. */
const CACHE = "dialysemaat-v1";
const PAGINAS = ["/", "/voeding", "/vocht", "/gezondheid", "/medicatie"];
const VAST = [
  "/manifest.webmanifest",
  "/icons/icon.svg",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/apple-touch-icon.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      // Elke pagina ophalen en ook de scripts, stijlen en lettertypen die erin genoemd staan.
      await Promise.all(
        PAGINAS.map(async (url) => {
          const res = await fetch(url, { cache: "no-store" });
          if (!res.ok) return;
          await cache.put(url, res.clone());
          const html = await res.text();
          const bestanden = [...new Set(html.match(/\/_next\/static\/[^"'\\\s)<>]+/g) || [])];
          await Promise.all(bestanden.map((b) => cache.add(b).catch(() => {})));
        }),
      );
      await Promise.all(VAST.map((b) => cache.add(b).catch(() => {})));
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const namen = await caches.keys();
      await Promise.all(namen.filter((n) => n !== CACHE).map((n) => caches.delete(n)));
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("message", (event) => {
  const data = event.data;
  if (!data || data.type !== "cache" || !Array.isArray(data.urls)) return;
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await Promise.all(
        data.urls
          .filter((u) => typeof u === "string" && u.startsWith(self.location.origin + "/_next/static/"))
          .map(async (u) => {
            if (!(await cache.match(u))) await cache.add(u).catch(() => {});
          }),
      );
    })(),
  );
});

async function eerstNetwerk(request, terugval) {
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(request);
    if (res.ok) cache.put(request, res.clone());
    return res;
  } catch (fout) {
    const opgeslagen = (await cache.match(request, { ignoreVary: true })) || (terugval && (await terugval(cache)));
    if (opgeslagen) return opgeslagen;
    throw fout;
  }
}

async function eerstCache(request) {
  const cache = await caches.open(CACHE);
  const opgeslagen = await cache.match(request, { ignoreVary: true });
  if (opgeslagen) return opgeslagen;
  const res = await fetch(request);
  if (res.ok) cache.put(request, res.clone());
  return res;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    // Pagina's: nieuwste versie als er internet is, anders de opgeslagen versie.
    event.respondWith(
      eerstNetwerk(request, async (cache) => (await cache.match(url.pathname)) || (await cache.match("/"))),
    );
    return;
  }

  if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/")) {
    // Bestanden met een vaste naam veranderen niet: direct uit de cache.
    event.respondWith(eerstCache(request));
    return;
  }

  event.respondWith(eerstNetwerk(request));
});

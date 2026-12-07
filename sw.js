const CACHE = "smc-v4";
const SHELL = ["./", "./index.html", "./services.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./fonts/inter-bold.woff", "./fonts/inter-extrabold.woff", "./fonts/inter-extrabolditalic.woff", "./fonts/inter-regular.woff", "./fonts/inter-semibold.woff", "./img/1e9710ad.webp", "./img/25db464a.webp", "./img/582ff8ac.webp", "./img/655fbd5c.webp", "./img/8694fe25.webp", "./img/8d7ecf0e.webp", "./img/92361c37.webp", "./img/95be5258.webp", "./img/9e35a820.webp", "./img/a2be5f1e.webp", "./img/b4afa480.webp", "./img/b597d873.webp", "./img/c260b59f.webp", "./img/f0bca3af.webp", "./img/f3caf622.webp"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(SHELL.map((u) => c.add(u).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((h) => h || caches.match("./index.html"))));
    return;
  }
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return r; })));
});

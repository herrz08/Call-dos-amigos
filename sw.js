/* Call dos amigos — service worker mínimo (PWA instalável).
   Cache só da casca (index/manifest/ícones); a call em si é WebRTC ao vivo
   e nunca passa por cache. Rede primeiro pro index: versão nova entra
   sem esperar; cache é só reserva offline da página. */
const CACHE = "call-dos-amigos-v12";
const CASCA = ["./", "index.html", "manifest.webmanifest", "icone.svg"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CASCA)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return; /* MQTT/TURN/etc: direto */
  if (/\/(version|android-version)\.json$/.test(url.pathname)) return; /* checagem de atualização: nunca cache */
  e.respondWith(
    fetch(e.request)
      .then((resp) => {
        const copia = resp.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copia)).catch(() => {});
        return resp;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true })
        .then((r) => r || caches.match("index.html")))
  );
});

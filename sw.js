// Gerado em parte por lanca.py: não mude a linha abaixo à mão.
const VERSAO = 3, ARQUIVOS = ["./", "app.js", "dados.js", "fontes/onest.woff2", "fontes/unbounded.woff2", "icones/192.png", "icones/512.png", "icones/mask.png", "index.html", "manifest.webmanifest"];
const CACHE = 'pega-app-' + VERSAO;
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS.map(u => new Request(u, { cache: 'reload' }))))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('pega-app-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'troca') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('/versao.json')) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});

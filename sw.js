/* Guarda o livro no aparelho para funcionar sem internet.
   Ao mudar qualquer arquivo do site, aumente o número da VERSAO. */
const VERSAO = 'fisica-v104';
const ARQUIVOS = ['./', 'index.html', 'conteudo.js', 'livro.js', 'historias.js', 'vestibulares.js', 'questoes.js', 's2_termo.js', 's2_optica.js', 's2_ondas.js', 'mulheres.js', 's3_eletro.js', 's3_circuitos.js', 's3_magnet.js', 'sims2.js', 'sims3.js', 'videos.js', 'duvidas.js', 'filtro.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    // arquivos do livro: tenta a internet primeiro (pega atualizações) e usa a cópia guardada se estiver offline
    e.respondWith(fetch(req).then(r => { const cp = r.clone(); caches.open(VERSAO).then(c => c.put(req, cp)); return r; }).catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
  } else if (/fonts\.(googleapis|gstatic)\.com/.test(url.hostname)) {
    // fontes: usa a cópia guardada, se houver
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => { const cp = res.clone(); caches.open(VERSAO).then(c => c.put(req, cp)); return res; })));
  }
});

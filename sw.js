// Guarda la app en el dispositivo para que funcione sin conexión.
const V = 'carrera-sas-1c5a051432';
const F = ['./', 'manifest.webmanifest', 'geist.woff2', 'icono-180.png', 'icono-192.png', 'icono-512.png', 'icono-512-m.png'];
addEventListener('install', e => e.waitUntil(caches.open(V)
  .then(c => c.addAll(F.map(f => new Request(f, {cache: 'reload'})))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(k => Promise.all(k.filter(x => x.startsWith('carrera-sas-') && x !== V).map(x => caches.delete(x))))
  .then(() => clients.claim())));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const k = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.match(k).then(r => r || fetch(e.request)));
});

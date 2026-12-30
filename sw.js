// Guarda la app en el dispositivo para que funcione sin conexión.
const V = 'carrera-sas-1194576242';
const F = ['./', 'manifest.webmanifest', 'geist.woff2', 'icono-180.png', 'icono-192.png', 'icono-512.png', 'icono-512-m.png'];
addEventListener('install', e => e.waitUntil(caches.open(V)
  .then(c => c.addAll(F.map(f => new Request(f, {cache: 'reload'})))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(k => Promise.all(k.filter(x => x.startsWith('carrera-sas-') && x !== V).map(x => caches.delete(x))))
  .then(async b => {
    await clients.claim();
    // Si había una versión anterior, recarga la app abierta (sin esperar, para no bloquear la activación).
    if (b.length) (await clients.matchAll({type: 'window'})).forEach(c => c.navigate(c.url).catch(() => {}));
  })));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const k = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.match(k).then(r => r || fetch(e.request)));
});

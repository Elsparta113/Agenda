// Permite instalar la app en la tablet. Siempre busca primero la versión más nueva en internet
// (así las actualizaciones en GitHub llegan solas) y solo usa la copia guardada si no hay conexión.
// Nunca guarda datos de la agenda: las citas siempre se piden a Google.
const CACHE = 'salon-dp-v2';
const BASICOS = ['./', './index.html', './manifest.webmanifest', '../config.js', '../imagenes/icono-192.png'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASICOS)).catch(() => {}));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return; // la agenda (Google) no pasa por aquí
  e.respondWith(
    fetch(e.request)
      .then(r => { const copia = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)); return r; })
      .catch(() => caches.match(e.request))
  );
});

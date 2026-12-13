/* Service worker mínimo: guarda o invólucro para abrir mesmo com rede fraca.
   Os dados da CASA vêm sempre do Google (não são guardados aqui). */
var CACHE = 'casa-pwa-v1';
var FICHEIROS = ['./', './index.html', './config.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/logo.svg'];
self.addEventListener('install', function(e){ e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(FICHEIROS); })); self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); })); })); self.clients.claim(); });
self.addEventListener('fetch', function(e){
  if (new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function(r){ var copia = r.clone(); caches.open(CACHE).then(function(c){ c.put(e.request, copia); }); return r; }).catch(function(){ return caches.match(e.request); }));
});

/* Offline support: try the network first, fall back to the saved copy. Bump VERSION on each release. */
var VERSION = 'rukhsati-15';
var FILES = ['./', 'index.html', 'styles.css', 'config.js', 'signs.js', 'questions.js', 'lang/ur.js', 'lang/hi.js', 'lang/ml.js', 'lang/ta.js', 'lang/bn.js', 'lang/ne.js', 'lang/tl.js', 'app.js', 'icon.svg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'manifest.webmanifest'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  // videos stream straight from the network and are not saved for offline use
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.indexOf('/videos/') >= 0) return;
  e.respondWith(fetch(e.request).then(function (res) {
    if (res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(e.request, copy); }); }
    return res;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }); }));
});

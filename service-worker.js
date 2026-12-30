const CACHE_NAME = 'motops-static-v1';
const PRECACHE_URLS = [
  'index.html',
  'style.css',
  'app.js',
  'site.webmanifest',
  'lib/three.min.js',
  'lib/OrbitControls.js',
  'fonts/inter.woff2',
  'fonts/jetbrains-mono.woff2',
  'assets/apple-touch-icon.png',
  'assets/favicon-16.png',
  'assets/favicon-32.png',
  'assets/favicon-48.png',
  'assets/favicon-64.png',
  'assets/favicon.ico',
  'assets/icon-192.png',
  'assets/icon.png',
  'assets/wechat-share.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(PRECACHE_URLS.map(async path => {
      const url = new URL(path, self.registration.scope);
      const response = await fetch(url, { cache: 'no-cache' });
      if (!response.ok) {
        throw new Error(`Failed to precache ${url}: ${response.status}`);
      }
      await cache.put(url, response);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames
      .filter(name => name.startsWith('motops-static-') && name !== CACHE_NAME)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const scope = new URL(self.registration.scope);
  const requestUrl = new URL(request.url);

  if (request.method !== 'GET' || requestUrl.origin !== scope.origin || !requestUrl.href.startsWith(scope.href)) {
    return;
  }

  const cacheKey = request.mode === 'navigate'
    ? new URL('index.html', scope).href
    : (() => {
      requestUrl.search = '';
      requestUrl.hash = '';
      return requestUrl.href;
    })();

  const cachePromise = caches.open(CACHE_NAME);
  const updatePromise = fetch(request, { cache: 'no-cache' }).then(response => {
    if (!response.ok || response.type === 'opaque') {
      return response;
    }
    return cachePromise
      .then(cache => cache.put(cacheKey, response.clone()))
      .catch(error => {
        console.warn('[MotoPS] 无法更新本地缓存:', cacheKey, error);
      })
      .then(() => response);
  });

  event.waitUntil(updatePromise.catch(error => {
    console.warn('[MotoPS] 联网校验失败，继续使用本地缓存:', cacheKey, error);
  }));
  event.respondWith(cachePromise
    .then(cache => cache.match(cacheKey))
    .then(cachedResponse => cachedResponse || updatePromise));
});

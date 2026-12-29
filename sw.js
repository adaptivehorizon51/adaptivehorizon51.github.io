const CACHE_NAME = 'ah51-portfolio-v19';
const STATIC_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './glass.css',
  './glass-optics.css',
  './header-glass.js',
  './neko-section.js',
  './neko-section.css',
  './vendor/liquidglass/components.js',
  './vendor/liquidglass/liquid-glass.js',
  './script.js',
  './profile-picture.png',
  './favicon.ico',
  './manifest.webmanifest'
];
const STATIC_ASSET_URLS = new Set(STATIC_ASSETS.map((asset) => new URL(asset, self.location.href).href));
const ROOT_URL = new URL('./', self.location.href).href;
const INDEX_URL = new URL('./index.html', self.location.href).href;
const CACHEABLE_EXTENSIONS = /\.(?:html|css|js|png|jpe?g|webp|svg|ico|woff2?|webmanifest)$/i;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        STATIC_ASSETS.map(async (asset) => {
          const response = await fetch(new Request(asset, { cache: 'reload' }));
          if (!response.ok || response.type !== 'basic') {
            throw new Error(`Failed to precache ${asset}: ${response.status}`);
          }
          await cache.put(asset, response);
        })
      )
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    Promise.all([
      caches.keys().then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
      ),
      self.clients.claim()
    ])
  );
});

self.addEventListener('message', (event) => {
  if (event.data?.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;

  if (event.request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(event.request);
          if (response.ok && response.type === 'basic') {
            const cache = await caches.open(CACHE_NAME);
            const navigationKey = requestUrl.pathname === new URL(ROOT_URL).pathname || requestUrl.pathname === new URL(INDEX_URL).pathname ? INDEX_URL : requestUrl.pathname;
            await cache.put(navigationKey, response.clone());
          }
          return response;
        } catch {
          const cache = await caches.open(CACHE_NAME);
          return (
            (await cache.match(event.request, { ignoreSearch: true })) ||
            ((requestUrl.pathname === new URL(ROOT_URL).pathname || requestUrl.pathname === new URL(INDEX_URL).pathname) && (await cache.match(INDEX_URL))) ||
            new Response('Offline', { status: 503, statusText: 'Service Unavailable' })
          );
        }
      })()
    );
    return;
  }

  const normalizedUrl = new URL(requestUrl.pathname, self.location.origin).href;
  const isCacheable = STATIC_ASSET_URLS.has(normalizedUrl) || CACHEABLE_EXTENSIONS.test(requestUrl.pathname);
  if (!isCacheable) return;

  const networkPromise = fetch(event.request)
    .then(async (response) => {
      if (response.ok && response.type === 'basic') {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(normalizedUrl, response.clone());
      }
      return response;
    })
    .catch(() => null);

  event.waitUntil(networkPromise);

  event.respondWith(
    (async () => {
      const fresh = await networkPromise;
      if (fresh) return fresh;
      const cache = await caches.open(CACHE_NAME);
      return (
        (await cache.match(normalizedUrl, { ignoreSearch: true })) ||
        new Response('', { status: 504, statusText: 'Offline' })
      );
    })()
  );
});

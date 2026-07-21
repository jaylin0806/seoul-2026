/* 離線快取：stale-while-revalidate。
   立刻回快取（可離線），同時背景抓新版寫回，下次開就是新版。
   大改版可把 CACHE 版本號 +1 強制清舊快取。 */
const CACHE = 'seoul2026-v2';
const ASSETS = [
  './', 'index.html', 'styles.css', 'data.js', 'app.js',
  'manifest.json', 'icons/icon.svg'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;   // Naver/Klook 走網路
  e.respondWith(
    caches.open(CACHE).then(cache =>
      cache.match(e.request).then(cached => {
        const network = fetch(e.request).then(res => {
          if (res && res.status === 200) cache.put(e.request, res.clone());
          return res;
        }).catch(() => cached || cache.match('index.html'));
        return cached || network;   // 有快取先回快取，同時背景更新
      })
    )
  );
});

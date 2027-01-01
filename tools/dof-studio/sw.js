/* Depth of Field Studio — Offline Service Worker (© 2027 György László)
 * Bump CACHE_VERSION whenever you update index.html, manifest.json, or assets
 * so returning PWA users refresh their offline copy automatically.
 */
const CACHE_VERSION = 'dof-studio-v58';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './data/presets.js',
  './data/study-data.js',
  './vendor/tailwindcss.min.js',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  '../../shared/assets/characters/hero_female.webp',
  '../../shared/assets/characters/hero_male.webp',
  '../../shared/assets/characters/bg_figure.webp',
  '../../shared/assets/characters/hero_bust.webp',
  './assets/fg_clapper.webp',
  './assets/fg_lightbulb.webp',
  './assets/fg_candle.webp',
  './assets/bg_avenue_day.jpg',
  './assets/bg_avenue_night.jpg',
  './assets/inf_sky_clouds.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Only cache same-origin requests; let external links (CML, AUB, etc.) go straight to network
  if (url.origin !== self.location.origin) return;

  // Network-first so updates appear immediately on refresh while preserving offline fallback
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((m) => m || (req.mode === 'navigate' ? caches.match('./index.html') : undefined)))
  );
});

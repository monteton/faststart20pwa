// Service Worker: приложение открывается и без интернета.
// Страницы и картинки берутся из сети, а при отсутствии связи — из кэша. Видео с BotHelp не кэшируются.
const CACHE_NAME = 'faststart20-pwa-v1';
const KEEP = [CACHE_NAME];   // кэши, которые не удаляем при обновлении
const PRECACHE = [
  "./",
  "./access-control.js",
  "./app.css",
  "./app.js",
  "./bonus.html",
  "./data.js",
  "./expired.html",
  "./icon-192.png",
  "./icon-512.png",
  "./index.html",
  "./main.html",
  "./manifest.json",
  "./menu-1300.html",
  "./pp-recepty.html",
  "./premium.css",
  "./press-detail-1.html",
  "./press.html",
  "./recipes.html",
  "./trenirovki.html",
  "./view-pdf.html",
  "./welcome.html",
  "./assets/base.css",
  "./assets/bystry-data.js",
  "./assets/nav.css",
  "./assets/pages.css",
  "./assets/pages.js",
  "./assets/player.js",
  "./assets/theme.css",
  "./assets/theme.js",
  "./images/3d-arrow.png",
  "./images/3d-badge.png",
  "./images/3d-button.png",
  "./images/3d-heart.png",
  "./images/3d-help.png",
  "./images/3d-home.png",
  "./images/3d-leaf.png",
  "./images/3d-nav-glass.png",
  "./images/3d-play.png",
  "./images/3d-profile.png",
  "./images/Gemini_Generated_Image_7ixiv47ixiv47ixi.jpg",
  "./images/Gemini_Generated_Image_aumwcuaumwcuaumw.jpg",
  "./images/Gemini_Generated_Image_blksrhblksrhblks.jpg",
  "./images/Gemini_Generated_Image_cfwxcvcfwxcvcfwx.jpg",
  "./images/Gemini_Generated_Image_flny38flny38flny.jpg",
  "./images/Gemini_Generated_Image_gg4j5ngg4j5ngg4j.jpg",
  "./images/Gemini_Generated_Image_hthpyzhthpyzhthp.jpg",
  "./images/Gemini_Generated_Image_iy444piy444piy44.jpg",
  "./images/Gemini_Generated_Image_nm8rlsnm8rlsnm8r.jpg",
  "./images/Gemini_Generated_Image_oq6sz6oq6sz6oq6s.jpg",
  "./images/Gemini_Generated_Image_qcapp7qcapp7qcap.jpg",
  "./images/Gemini_Generated_Image_zh7mhyzh7mhyzh7m.jpg",
  "./images/cover-1300.jpg",
  "./images/healthy-food.jpg",
  "./images/main1.jpg",
  "./images/natali.jpg",
  "./img/train/w1.jpg",
  "./img/train/w2.jpg",
  "./img/train/w3.jpg",
  "./img/train/w4.jpg",
  "./img/train/w5.jpg",
  "./img/train/w6.jpg",
  "./img/train-new/w1.jpg",
  "./img/train-new/w2.jpg",
  "./img/train-new/w3.jpg",
  "./img/train-new/w4.jpg",
  "./img/train-new/w5.jpg",
  "./img/train-new/w6.jpg"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      Promise.all(PRECACHE.map(url => cache.add(url).catch(() => {})))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(names => Promise.all(names.filter(n => !KEEP.includes(n)).map(n => caches.delete(n))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || !url.protocol.startsWith('http')) return;
  if (url.hostname.includes('bothelp')) return;        // видео — только онлайн
  if (/\.pdf$/i.test(url.pathname)) return;             // большие PDF не храним
  if (req.headers.get('range')) return;

  event.respondWith((async () => {
    try {
      const response = await fetch(req);
      if (response.status === 200 || response.type === 'opaque') {
        const cache = await caches.open(CACHE_NAME);
        cache.put(req, response.clone());
      }
      return response;
    } catch (error) {
      const cached = await caches.match(req, { ignoreSearch: req.mode === 'navigate' });
      if (cached) return cached;
      throw error;
    }
  })());
});

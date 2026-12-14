/* Service worker Gerai Es Teh Poci — versi 1588ea22d0
 * - Kerangka aplikasi (HTML/CSS/JS/ikon): stale-while-revalidate → buka instan & bisa offline;
 *   versi baru otomatis dipakai pada pembukaan berikutnya.
 * - Pustaka CDN & font: cache-first (Chart.js, SheetJS, jsPDF, html2canvas, QR tetap jalan offline).
 * - Panggilan API Google Apps Script & foto Drive: SELALU lewat jaringan (tidak pernah dicache). */
const VERSION = '1588ea22d0';
const SHELL_CACHE = 'getp-shell-' + VERSION;
const CDN_CACHE = 'getp-cdn-v1';
const SHELL = ['./', './index.html', './css/style.css', './js/config.js', './js/app.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];
const CDN = [
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700&display=swap",
  "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css",
  "https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.js",
  "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js",
  "https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js",
  "https://cdn.jsdelivr.net/npm/jspdf-autotable@3.8.4/dist/jspdf.plugin.autotable.min.js",
  "https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js",
  "https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js"
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const shell = await caches.open(SHELL_CACHE);
    await shell.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })));
    const cdn = await caches.open(CDN_CACHE);
    await Promise.all(CDN.map(async u => { try { if (!(await cdn.match(u))) { const r = await fetch(u, { mode: 'cors' }); if (r.ok) await cdn.put(u, r); } } catch (e) { } }));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('getp-shell-') && k !== SHELL_CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (/(^|\.)script\.google(usercontent)?\.com$|(^|\.)drive\.google\.com$|googleusercontent\.com$/.test(url.hostname)) return;
  if (url.origin === self.location.origin) {
    event.respondWith((async () => {
      const cache = await caches.open(SHELL_CACHE);
      const hit = await cache.match(req, { ignoreSearch: true });
      const net = fetch(req).then(res => { if (res && res.ok) cache.put(url.pathname.endsWith('/') ? req : new Request(url.origin + url.pathname), res.clone()); return res; });
      if (hit) { event.waitUntil(net.catch(() => { })); return hit; }
      try { return await net; } catch (e) { return (await cache.match('./index.html')) || Response.error(); }
    })());
    return;
  }
  if (/cdn\.jsdelivr\.net$|fonts\.googleapis\.com$|fonts\.gstatic\.com$/.test(url.hostname)) {
    event.respondWith((async () => {
      const cache = await caches.open(CDN_CACHE);
      const hit = await cache.match(req, { ignoreVary: true });
      if (hit) return hit;
      const res = await fetch(req);
      if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
      return res;
    })());
  }
});

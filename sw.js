/* ملف الخدمة: يخلي المتجر يفتح بلا إنترنت، ويقبل التثبيت على الهاتف.
   النسخة الحالية: v84 — الصفحات والملفات تُجلب من الشبكة أولاً (network-first)،
   والصور وحدها تُخدَم من الكاش أولاً (cache-first) حيت ما كتتبدلش.
   إلا بدلت شي حاجة فالموقع، بدل رقم النسخة هنا (v17 → v18). */

const CACHE_NAME = "zk-bookshop-v84";

const PRECACHE = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./pwa.js",
  "./search.html",
  "./search.js",
  "./search-index.js",
  "./filter.js",
  "./free.html",
  "./archive.html",
  "./fonts/amiri-bold.woff2",
  "./fonts/amiri-regular.woff2",
  "./fonts/noto-naskh.woff2",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(PRECACHE);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (key) {
          return key !== CACHE_NAME;
        }).map(function (key) {
          return caches.delete(key);
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

function isImage(request, url) {
  return (
    request.destination === "image" ||
    /\/thumbs\//.test(url.pathname) ||
    /\/icons\//.test(url.pathname)
  );
}

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") {
    return;
  }

  const url = new URL(event.request.url);

  // ملفات التحقق (Google Search Console وغيرها): دايماً من الشبكة، بلا كاش وبلا fallback
  if (/google[0-9a-f]+\.html$/.test(url.pathname)) {
    event.respondWith(fetch(event.request));
    return;
  }

  // الصور: الكاش أولاً، ومن بعد الشبكة
  if (isImage(event.request, url)) {
    event.respondWith(
      caches.match(event.request).then(function (cached) {
        if (cached) {
          return cached;
        }
        return fetch(event.request).then(function (response) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(event.request, copy);
          });
          return response;
        });
      })
    );
    return;
  }

  // الصفحات والملفات: الشبكة أولاً، وإلا فشلت رجع للكاش
  event.respondWith(
    fetch(event.request).then(function (response) {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(function (cache) {
        cache.put(event.request, copy);
      });
      return response;
    }).catch(function () {
      return caches.match(event.request).then(function (cached) {
        if (cached) {
          return cached;
        }
        return caches.match("./index.html");
      });
    })
  );
});

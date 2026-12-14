/* =====================================================================
   DIVINE RAY BY BHAGYASHREE — SMART IMMUTABLE MEDIA CACHE (sw.js)
   • Caches product photos permanently by unique URL (0ms repeat loads)
   • Replaced product photos get a new unique URL, so updates show immediately
   • NEVER caches /api/*, HTML, CSS, JS, logo.png, or video streams
===================================================================== */
const MEDIA_CACHE = "dr-media-cache-v1";
const MAX_CACHED_IMAGES = 180;

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((k) => k.startsWith("dr-media-cache-") && k !== MEDIA_CACHE)
        .map((k) => caches.delete(k))
    );
    await self.clients.claim();
  })());
});

function isCacheableProductImage(url) {
  try {
    const u = new URL(url);
    const path = u.pathname.toLowerCase();

    // Never cache video streams (range requests / large files)
    if (/\.(mp4|mov|webm|m4v|3gp)$/.test(path)) return false;

    // 1. Cloudinary product photos & Cloudinary video JPG posters (unique versioned URLs)
    if (u.hostname === "res.cloudinary.com") {
      if (path.includes("/image/upload/")) return true;
      if (path.includes("/video/upload/") && /\.(jpg|jpeg|png|webp)$/.test(path)) return true;
    }

    // 2. Legacy PythonAnywhere product images (unique uploaded filenames)
    if (
      u.hostname === "divineray.pythonanywhere.com" &&
      path.startsWith("/uploads/") &&
      /\.(jpg|jpeg|png|webp|avif|gif)$/.test(path)
    ) {
      return true;
    }

    return false;
  } catch {
    return false;
  }
}

async function trimCacheIfNeeded(cache) {
  try {
    const keys = await cache.keys();
    if (keys.length > MAX_CACHED_IMAGES) {
      const overflow = keys.length - MAX_CACHED_IMAGES;
      await Promise.all(keys.slice(0, overflow).map((req) => cache.delete(req)));
    }
  } catch {}
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  if (req.headers && req.headers.get("range")) return;
  if (!isCacheableProductImage(req.url)) return;

  event.respondWith((async () => {
    const cache = await caches.open(MEDIA_CACHE);
    const cached = await cache.match(req.url);
    if (cached) return cached;

    try {
      const netRes = await fetch(req);
      if (netRes && (netRes.ok || netRes.type === "opaque")) {
        cache.put(req.url, netRes.clone()).then(() => trimCacheIfNeeded(cache)).catch(() => {});
      }
      return netRes;
    } catch (err) {
      return cached || Response.error();
    }
  })());
});

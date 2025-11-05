// Service Worker Asisten KU
const CACHE_NAME = "ku-assistant-v1";
const STATIC_CACHE = "ku-assistant-static-v1";
const RUNTIME_CACHE = "ku-assistant-runtime-v1";

// Assets to cache on install
const PRECACHE_ASSETS = [
  "/",
  "/site.webmanifest",
  "/logo-ku.png",
  "/images/favicon-16x16.png",
  "/images/favicon-32x32.png",
  "/images/apple-touch-icon.png",
  "/images/android-chrome-192x192.png",
  "/images/android-chrome-512x512.png",
  // Add other static assets as needed
];

// Install event - cache static assets
self.addEventListener("install", (event) => {
  console.log("[SW] Installing service worker...");

  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) => {
        console.log("[SW] Precaching static assets");
        return cache.addAll(PRECACHE_ASSETS);
      })
      .then(() => {
        console.log("[SW] Static assets cached successfully");
        return self.skipWaiting();
      })
      .catch((error) => {
        console.error("[SW] Failed to cache static assets:", error);
      })
  );
});

// Activate event - clean up old caches
self.addEventListener("activate", (event) => {
  console.log("[SW] Activating service worker...");

  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== STATIC_CACHE && cacheName !== RUNTIME_CACHE) {
              console.log("[SW] Deleting old cache:", cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        console.log("[SW] Service worker activated");
        return self.clients.claim();
      })
  );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Handle same-origin requests
  if (url.origin === location.origin) {
    // Handle navigation requests
    if (request.mode === "navigate") {
      event.respondWith(
        caches
          .match("/")
          .then((cachedResponse) => {
            if (cachedResponse) {
              return cachedResponse;
            }
            return fetch(request).then((response) => {
              const responseClone = response.clone();
              caches.open(RUNTIME_CACHE).then((cache) => {
                cache.put(request, responseClone);
              });
              return response;
            });
          })
          .catch(() => {
            // Fallback page for offline navigation
            return caches.match("/");
          })
      );
      return;
    }

    // Handle static assets
    if (
      request.destination === "image" ||
      request.destination === "script" ||
      request.destination === "style" ||
      request.url.includes("/images/") ||
      request.url.includes(".png") ||
      request.url.includes(".jpg") ||
      request.url.includes(".jpeg") ||
      request.url.includes(".svg")
    ) {
      event.respondWith(
        caches.match(request).then((cachedResponse) => {
          if (cachedResponse) {
            return cachedResponse;
          }

          return fetch(request).then((response) => {
            // Cache successful responses
            if (response.status === 200) {
              const responseClone = response.clone();
              caches.open(STATIC_CACHE).then((cache) => {
                cache.put(request, responseClone);
              });
            }
            return response;
          });
        })
      );
      return;
    }
  }

  // Handle API requests with network-first strategy
  if (url.pathname.startsWith("/api/") || request.url.includes("api")) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          // Cache successful API responses for offline use
          if (response.status === 200) {
            const responseClone = response.clone();
            caches.open(RUNTIME_CACHE).then((cache) => {
              cache.put(request, responseClone);
            });
          }
          return response;
        })
        .catch(() => {
          // Fallback to cached API response if available
          return caches.match(request);
        })
    );
    return;
  }

  // Default: try cache first, then network
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      return (
        cachedResponse ||
        fetch(request).catch(() => {
          // If both cache and network fail, return offline page for navigation
          if (request.mode === "navigate") {
            return caches.match("/");
          }
        })
      );
    })
  );
});

// Background sync for offline actions (if supported)
self.addEventListener("sync", (event) => {
  console.log("[SW] Background sync triggered:", event.tag);

  if (event.tag === "background-sync") {
    event.waitUntil(
      // Handle background sync logic here
      console.log("[SW] Performing background sync...")
    );
  }
});

// Push notification handler (for future features)
self.addEventListener("push", (event) => {
  console.log("[SW] Push notification received:", event);

  const options = {
    body: "Anda memiliki pesan baru dari Asisten KU",
    icon: "/images/android-chrome-192x192.png",
    badge: "/images/favicon-32x32.png",
    vibrate: [200, 100, 200],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1,
    },
    actions: [
      {
        action: "explore",
        title: "Buka Aplikasi",
        icon: "/images/android-chrome-192x192.png",
      },
      {
        action: "close",
        title: "Tutup",
        icon: "/images/favicon-32x32.png",
      },
    ],
  };

  event.waitUntil(self.registration.showNotification("Asisten KU", options));
});

// Notification click handler
self.addEventListener("notificationclick", (event) => {
  console.log("[SW] Notification clicked:", event);

  event.notification.close();

  if (event.action === "explore") {
    event.waitUntil(clients.openWindow("/"));
  }
});

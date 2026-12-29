const CACHE_NAME = "higgin-digital-padlock-v2";

const CORE_ASSETS = [
  "manifest.webmanifest",
  "app/",
  "app/index.html",
  "app/styles.css",
  "app/app.js",
  "app/icon-192.png",
  "app/icon-512.png",
  "app/assets/padlock-icon.svg",
  "SECURITY_TOOLS_LIBRARY/tools.js",
  "app/assets/artwork/account-protection.webp",
  "app/assets/artwork/backup-recovery.webp",
  "app/assets/artwork/data-protection.webp",
  "app/assets/artwork/device-security.webp",
  "app/assets/artwork/digital-identity.webp",
  "app/assets/artwork/email-security.webp",
  "app/assets/artwork/internet-privacy.webp",
  "app/assets/artwork/malware-protection.webp",
  "app/assets/artwork/network-security.webp",
  "app/assets/artwork/password-security.webp",
  "app/assets/tool-icons/authenticator.svg",
  "app/assets/tool-icons/backup.svg",
  "app/assets/tool-icons/browser.svg",
  "app/assets/tool-icons/communications.svg",
  "app/assets/tool-icons/encryption.svg",
  "app/assets/tool-icons/firefox.svg",
  "app/assets/tool-icons/general.svg",
  "app/assets/tool-icons/integrity.svg",
  "app/assets/tool-icons/investigation.svg",
  "app/assets/tool-icons/network.svg",
  "app/assets/tool-icons/password.svg",
  "app/assets/tool-icons/protection.svg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      const assets = CORE_ASSETS.map(path =>
        new URL(path, self.registration.scope).href
      );
      return cache.addAll(assets);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(names =>
      Promise.all(
        names
          .filter(name => name.startsWith("higgin-digital-padlock-") && name !== CACHE_NAME)
          .map(name => caches.delete(name))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(async () => {
        return await caches.match(request) ||
          await caches.match(
            new URL("app/index.html", self.registration.scope).href
          );
      })
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request);
    })
  );
});

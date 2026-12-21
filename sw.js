self.addEventListener("install", (e) => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

const ICON_URL = "https://tes-taupe-kappa.vercel.app/icon-192.png";
const BADGE_URL = "https://tes-taupe-kappa.vercel.app/badge-72.png";

self.addEventListener("push", (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {
    data = { title: "Notifikasi", body: event.data ? event.data.text() : "" };
  }

  const title = data.title || "Notifikasi";
  const options = {
    body: data.body || "",
    icon: ICON_URL,
    badge: BADGE_URL,
    data: { url: data.url || "/" },
    vibrate: [200, 100, 200],
    tag: "yussxy-notif",
    renotify: true
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = event.notification.data?.url || "/";

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const c of list) {
        if (c.url.includes(url) && "focus" in c) return c.focus();
      }
      if (clients.openWindow) return clients.openWindow(url);
    })
  );
}); 

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("push", (event) => {
  let payload = {};
  try {
    payload = event.data ? event.data.json() : {};
  } catch {
    payload = { title: "CaboVerde Conecta", body: event.data ? event.data.text() : "Tem uma nova notificação." };
  }
  const title = payload.title || "CaboVerde Conecta";
  const options = {
    body: payload.body || "Tem uma nova notificação.",
    icon: "/Logo%20caboverdeconecta.png",
    badge: "/Logo%20caboverdeconecta.png",
    data: { url: payload.url || "/" },
    tag: payload.tag || "cabo-verde-conecta",
    renotify: true,
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const rawUrl = event.notification.data && event.notification.data.url ? event.notification.data.url : "/";
  let target = "/";
  try {
    const parsed = new URL(rawUrl, self.location.origin);
    target = parsed.origin === self.location.origin ? parsed.href : self.location.origin + "/";
  } catch {
    target = self.location.origin + "/";
  }
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of windows) {
      if ("focus" in client) {
        if ("navigate" in client) await client.navigate(target);
        return client.focus();
      }
    }
    return self.clients.openWindow(target);
  })());
});

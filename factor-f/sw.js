// ตัวเก่าของแอป Factor F ที่อยู่ใต้ PK-check-app: ล้างที่เก็บไว้และเลิกทำงาน (แอปย้ายไป /PF-CHECK-APP/)
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("fcheck-")).map(k => caches.delete(k))))
  .then(() => self.registration.unregister()).then(() => self.clients.matchAll()).then(cs => cs.forEach(c => c.navigate(c.url)))); });

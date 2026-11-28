// เก็บไฟล์โปรแกรมไว้ในเครื่อง เพื่อเปิดใช้ได้โดยไม่ต้องต่อเน็ต
const CACHE = "kcheck-v11";
const FILES = ["./", "./index.html", "./manual.html", "./manifest.webmanifest",
  "./icons/icon-192.png", "./icons/developer.jpg", "./icons/icon-512.png", "./icons/icon-192-maskable.png", "./icons/icon-512-maskable.png",
  "./fonts/Sarabun-Regular.ttf", "./fonts/Sarabun-Bold.ttf", "./fonts/Kanit-Medium.ttf"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  // หน้าโปรแกรม: ลองโหลดรุ่นใหม่จากเน็ตก่อน ไม่มีเน็ตใช้ที่เก็บไว้ · ไฟล์อื่น: ใช้ที่เก็บไว้ก่อน
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put("./index.html", c)); } return r; })
      .catch(() => caches.match("./index.html")));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});

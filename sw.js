// เก็บไฟล์โปรแกรมไว้ในเครื่อง เพื่อเปิดใช้ได้โดยไม่ต้องต่อเน็ต
const CACHE = "kcheck-v19";
const FILES = ["./", "./index.html", "./manual.html", "./manifest.webmanifest",
  "./icons/icon-192.png", "./icons/developer.jpg", "./icons/icon.svg", "./icons/icon-512.png", "./icons/icon-192-maskable.png", "./icons/icon-512-maskable.png",
  "./fonts/Sarabun-Regular.ttf", "./fonts/Sarabun-Bold.ttf", "./fonts/Kanit-Medium.ttf"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  // หน้าของโปรแกรมอื่นใต้โดเมนเดียวกัน (เช่น factor-f/ เดิม) ไม่ใช่ของแอปนี้ ไม่ต้องจัดการ
  if (new URL(e.request.url).pathname.includes("/factor-f/")) return;
  // หน้าเว็บ: ลองโหลดรุ่นใหม่จากเน็ตก่อน ไม่มีเน็ตใช้ที่เก็บไว้ · แต่ละหน้าเก็บแยกกัน (หน้าโปรแกรม / คู่มือ)
  // ไฟล์อื่น: ใช้ที่เก็บไว้ในแคชรุ่นปัจจุบันก่อน
  if (e.request.mode === "navigate") {
    const key = new URL(e.request.url).pathname.endsWith("/manual.html") ? "./manual.html" : "./index.html";
    e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(key, c)); } return r; })
      .catch(() => caches.open(CACHE).then(x => x.match(key))));
    return;
  }
  e.respondWith(caches.open(CACHE).then(x => x.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});

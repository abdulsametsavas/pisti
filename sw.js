// Service worker: oyunun dosyalarını telefona kaydeder, internet yokken oradan açar.
const DEPO = "pisti-1";
const DOSYALAR = [
  "./",
  "manifest.json",
  "ikonlar/favicon-48.png",
  "ikonlar/apple-touch-icon.png",
  "ikonlar/ikon-192.png",
  "ikonlar/ikon-512.png",
  "ikonlar/ikon-maskeli-192.png",
  "ikonlar/ikon-maskeli-512.png",
];

// İlk açılışta bütün dosyaları depoya koy.
self.addEventListener("install", (olay) => {
  self.skipWaiting();
  olay.waitUntil(
    caches.open(DEPO).then((depo) => depo.addAll(DOSYALAR.map((d) => new Request(d, { cache: "reload" }))))
  );
});

// Bu oyunun eski depolarını sil.
self.addEventListener("activate", (olay) => {
  olay.waitUntil(
    caches.keys()
      .then((adlar) => Promise.all(adlar.filter((ad) => ad.startsWith("pisti-") && ad !== DEPO).map((ad) => caches.delete(ad))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (olay) => {
  const istek = olay.request;
  if (istek.method !== "GET" || !istek.url.startsWith(self.registration.scope)) return;
  // Sayfanın kendisi hep "./" adıyla saklanır.
  const anahtar = istek.mode === "navigate" ? "./" : istek;
  olay.respondWith(getir(olay, istek, anahtar));
});

// Önce internetten en yeni hâlini dene. İnternet yoksa ya da 2,5 saniyede cevap gelmezse depodakini aç.
async function getir(olay, istek, anahtar) {
  const depo = await caches.open(DEPO);
  const internet = fetch(istek).then(async (cevap) => {
    if (cevap.ok) await depo.put(anahtar, cevap.clone());
    return cevap;
  });
  olay.waitUntil(internet.catch(() => {}));

  const depodaki = await depo.match(anahtar);
  if (!depodaki) return internet;
  const sureDoldu = new Promise((bitti) => setTimeout(() => bitti(depodaki), 2500));
  return Promise.race([internet.then((c) => (c.ok ? c : depodaki)).catch(() => depodaki), sureDoldu]);
}

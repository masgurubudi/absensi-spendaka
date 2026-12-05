/* Service worker — Absensi Siswa QR (varian Orang Tua, ONLINE ONLY).
   Versi ini TIDAK menyimpan apa pun di cache: setiap buka halaman selalu
   mengambil versi terbaru dari server. Service worker ini hanya bertugas
   membersihkan service worker + cache lama (v1) di HP yang pernah membuka
   versi lama, lalu menonaktifkan dirinya sendiri. */
self.addEventListener("install", function(e){
  e.waitUntil(self.skipWaiting());
});
self.addEventListener("activate", function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.map(function(k){ return caches.delete(k); }));
    }).then(function(){ return self.registration.unregister(); })
  );
});

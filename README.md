# Presensi Siswa — Versi Orang Tua

Aplikasi pemantau kehadiran anak untuk orang tua siswa SMP Negeri 2 Kebonagung.
Beranda hanya punya **satu tombol: "Pantau Kehadiran Anak"** — tanpa PIN,
tanpa pemindai. Orang tua mencari anak dengan nama atau NIS, lalu melihat
catatan kehadiran anaknya hari itu dan hari-hari sebelumnya (Datang, Sholat
Dhuhur, Pulang, Berhalangan, Sakit/Izin).

Versi ini dipakai di **smpn2kebonagung.sch.id/absensi/** dan di GitHub Pages
repo ini. Menu guru (Scan Absensi, Rekap Guru, Kartu & QR, Koreksi Absensi)
**tidak ada di repo ini** — versi guru dipakai lewat alamat sekolah khusus
guru, bukan dari repo ini.

## File

| File | Isi |
|---|---|
| `index.html` | Aplikasi (satu halaman: hanya Orang Tua) |
| `roster.js` | Daftar siswa — 402 siswa aktif TP 2026/2027 (7A–7D, 8A–8E, 9A–9D) |
| `firebase-app-compat.js`, `firebase-firestore-compat.js` | Firebase JS SDK 10.12.5 (lokal, supaya bisa dibuka offline) |
| `sw.js` | Service worker — menyimpan app shell di HP |
| `manifest.webmanifest` | Manifest PWA (nama, ikon, tampil layar penuh) |
| `icon-192.png`, `icon-512.png` | Ikon aplikasi (diunggah lewat situs sekolah; tidak ikut push GitHub karena biner) |

## Data

- Data kehadiran dibaca dari Firestore proyek `database-mpi-spendaka`,
  koleksi `absensi_siswa_qr` (satu dokumen per siswa per hari,
  `YYYY-MM-DD_NIS`). Versi ini hanya membaca — tidak menulis apa pun.
- Daftar siswa: hanya NIS, nama, dan kelas yang dipakai. Isi QR pada Kartu
  Siswa: `NIS-NAMA` dengan spasi ditulis `+`, contoh
  `4572-ADIELLA+AGITHA+PUTRI` — sama persis dengan kartu fisik.
- Siswa yang nonaktif (pindah/keluar) disembunyikan lewat Firestore
  `config/siswa` dan tidak bisa dicari di sini.

## Aturan waktu

- Jam masuk: **07.00 WIB**; terlambat bila scan Datang lewat 07.00.
- Jam pulang: **Senin 14.40, Selasa–Kamis 14.00, Jumat 11.00**.
  **Sabtu dan Minggu libur.**
- Kartu Datang di hari libur tampil **"Libur"**.

## Catatan

- `jsQR.min.js` dan `qrcode.min.js` masih ada di repo dari versi lama
  (aplikasi lengkap) dan **tidak dipakai lagi** oleh versi ini — `index.html`
  baru tidak memuatnya. Akan dihapus dari repo secara terpisah.
- Riwayat: repo ini sebelumnya berisi aplikasi lengkap (Scan + Rekap +
  Kartu & QR + PIN). Sejak 5 Des 2026 repo ini diganti menjadi versi Orang
  Tua saja, sesuai pemisahan aplikasi di alamat sekolah.

Design by [rasa.web.id](https://rasa.web.id)

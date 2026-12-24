# KAVAL — portofolio studio web design

Situs portofolio fiktif untuk studio web design, dengan studi kasus utama **VALO (gaming gear)**.
Tujuannya memperlihatkan cara sebuah *company profile* bercerita — bukan katalog.

## Menjalankan
Buka `index.html` langsung di browser (klik dua kali). Tidak perlu server, tidak perlu build.
Untuk pengalaman terbaik, sajikan lewat server statis: `python -m http.server 8765` lalu buka http://127.0.0.1:8765/.

## Halaman
- `index.html` — beranda: hero, pernyataan, karya terpilih, layanan, studio, paket, jurnal, kontak.
- `work.html` — daftar karya dengan penyaring (Semua / Company profile / Web app / E-commerce).
- `case.html?slug=valo-gaming-gear` — studi kasus; slug: valo-gaming-gear, ruang-seduh, arena-esports, nara-audio, kandang-esports.

## Semua isi ada di satu file
`assets/js/data.js` — teks, proyek, metrik, layanan, paket, jurnal, kontak.
Ubah di situ, seluruh halaman ikut berubah (header, footer, halaman karya, studi kasus).

## Ganti identitas studio
Di `assets/js/data.js` bagian `studio`: nama, kota, email, WhatsApp, Instagram, LinkedIn, jam kerja.
Warna dan huruf ada di `:root` pada `assets/css/main.css` (tinta, kertas, satu aksen sinyal).

## Aset
- `assets/img/` — foto webp + jpg (sumber: Pexels, lisensi bebas; lihat `SOURCES.md`).
- `assets/fonts/` — Archivo (variable, latin) + JetBrains Mono, di-host sendiri agar bisa dibuka offline.
- `assets/css/main.css`, `assets/js/app.js` — sistem desain dan renderer.

## Catatan
Nama merek, angka, dan kutipan klien adalah ilustrasi untuk memperlihatkan format studi kasus.
Formulir kontak tidak mengirim data; ia menyusun pesan lalu membuka WhatsApp.

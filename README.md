# Adaptive Horizon 5.1

Portofolio proyek embedded, IoT, audio, dan web. Antarmuka Liquid Glass memakai HTML, CSS, dan JavaScript tanpa proses build.

## Jalankan secara lokal

Dari direktori situs, jalankan:

```sh
python -m http.server 8000
```

Buka http://localhost:8000. Gunakan server HTTP lokal agar simulasi dan service worker dapat berjalan.

## Publikasikan

Salin berkas situs ke direktori publik repositori GitHub Pages yang digunakan untuk situs ini. Pastikan `index.html`, `styles.css`, `glass.css`, `script.js`, `sw.js`, `manifest.webmanifest`, dan gambar profil ikut disalin. Commit dan publikasikan melalui konfigurasi GitHub Pages yang sudah digunakan.

Saat mengubah aset, perbarui nama cache di `sw.js` agar versi baru dapat digunakan oleh pengunjung lama.

## Fitur

- Tema gelap dan terang dengan permukaan kaca, pilihan tema tersimpan.
- Filter proyek berdasarkan kategori dan navigasi bagian dengan indikator progres.
- Simulasi TFT/OLED dengan pilihan arah, kecepatan, notifikasi, dan tombol reset.
- Pratinjau NEKO.AI 3D dengan jeda otomatis di luar layar atau saat tab tersembunyi.
- Bahasa Indonesia, Inggris, Melayu, Ceko, dan Rusia.
- Tata letak responsif, dukungan keyboard, dan pengurangan animasi sesuai preferensi sistem.

## Pembiasan LiquidGlass

Navigasi, filter proyek, dan slider kecepatan menggunakan modul [Liquid Glass for the Web](https://github.com/gentpan/liquidglass). Modul sumber disertakan di `vendor/liquidglass/` bersama lisensi MIT dan atribusi ikon Lucide.

Seluruh header memakai pembiasan backdrop pada Chrome dan Edge, dengan pantulan yang mengikuti penunjuk. Browser lain menggunakan blur kaca sebagai fallback. Teks dan logo berada di atas lapisan kaca agar tetap tajam.

Pembiasan atas konten halaman bebas bergantung pada mesin browser. Chrome dan Edge mendukung pembiasan backdrop. Safari dan Firefox memakai blur untuk backdrop tanpa gambar yang ditandai, sementara lensa atas konten dan kontrol tetap memakai filter SVG. Lihat [dokumentasi kompatibilitas](https://liquidglass.dev/docs/#browser-support).

## Animasi NEKO.AI

Pratinjau memuat simulasi hanya ketika terlihat dan diizinkan berjalan. Render WebGL berhenti saat pratinjau keluar dari layar, tab tersembunyi, atau tombol jeda ditekan. Simulasi dilanjutkan dari keadaan terakhir ketika terlihat kembali.

Render dibatasi hingga 30 FPS, resolusi maksimum 1280 × 720, dan rasio piksel maksimum 1. Preferensi pengurangan gerakan menahan pemutaran sampai pengunjung memilih menjalankannya. Simulasi lengkap tersedia di [neko/index.html](neko/index.html). Three.js 0.160.0 disertakan secara lokal dengan lisensi MIT di `vendor/three/LICENSE`.

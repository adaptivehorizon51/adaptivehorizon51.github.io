# Adaptive Horizon 5.1

Portofolio embedded, IoT, audio, dan web dengan tampilan teknis yang diperbarui.
Situs statis ini menggunakan HTML, CSS, dan JavaScript tanpa proses build.

## Jalankan secara lokal

Dari folder ini jalankan:

```bash
python -m http.server 8000
```

Buka `http://localhost:8000`. Server HTTP diperlukan untuk service worker dan modul simulasi 3D.

## Isi

- Portofolio dengan filter kategori dan tautan proyek
- Simulasi navigasi TFT/OLED dengan pilihan arah, kecepatan, dan notifikasi
- Pratinjau NEKO.AI dengan kontrol jeda dan pemuatan saat terlihat
- Bahasa Indonesia, Inggris, Melayu, Ceko, dan Rusia
- Tema gelap dan terang, navigasi keyboard, serta dukungan reduced motion
- Ilustrasi PCB di `assets/horizon-board.svg`

## Publikasi GitHub Pages

Salin isi folder ini ke sumber publikasi GitHub Pages yang digunakan repositori.
Pertahankan struktur `assets/`, `neko/`, dan `vendor/`. Ketika mengubah aset,
perbarui `CACHE_NAME` di `sw.js` agar pengunjung menerima versi baru.
Tidak ada proses publikasi otomatis dari paket ini.

Simulasi NEKO.AI dan Three.js lokal berasal dari repositori Adaptive Horizon.
Lisensi Three.js tersedia di `vendor/three/LICENSE`.

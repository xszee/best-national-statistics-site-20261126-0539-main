# NusaStat — Statistik Indonesia

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/xszee/best-national-statistics-site-20261126-0539-main/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/xszee/best-national-statistics-site-20261126-0539-main/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

NusaStat adalah situs statistik nasional Indonesia yang dibuat untuk kompetisi
[make.fun](https://make.fun/bounty/best-national-statistics-site-20261126-0539):
ringkasan indikator utama, penduduk, ekonomi, ketenagakerjaan, kesehatan,
pendidikan, dan perbandingan 12 provinsi berpenduduk terbanyak.

Setiap angka mencantumkan sumber dan tahun rujukannya — sebagian besar dari
Badan Pusat Statistik (BPS). Situs ini statis: berkas di `app/` saja, tanpa
build step, tanpa permintaan jaringan, dan grafik digambar sendiri di canvas.

## Struktur

- `app/index.html` — kerangka situs (navigasi, wadah halaman, kaki).
- `app/css/style.css` — seluruh gaya: palet teal–amber, kartu, tabel, responsif.
- `app/js/data.js` — semua angka Indonesia beserta sumber dan tahun.
- `app/js/charts.js` — grafik canvas buatan sendiri (batang, garis, donat).
- `app/js/views.js` — tujuh halaman: ringkasan, penduduk, ekonomi, kerja, sehat, didik, provinsi.
- `app/js/router.js` — perute hash `#/...`.
- `app/js/main.js` — mulai situs dan tombol menu ponsel.
- `main.ts` — menyalin `app/` dan `screenshots/` lalu menulis `dossier.json`.
- `vendor/makefun-frontend.ts` — pustaka dossier dari kit, tanpa perubahan.

## Menjalankan

```sh
python3 -m http.server 8080 --directory app
```

Lalu buka http://localhost:8080 — atau sajikan `app/` dengan server statis apa pun.

## Menyerahkan

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` menyalin `app/` dan `screenshots/` ke direktori keluaran dan menulis
`dossier.json` dengan `buildDossier` dari `vendor/makefun-frontend.ts`.

## Lisensi

MIT — lihat `LICENSE`.

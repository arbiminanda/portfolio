# Portofolio Muhammad Arbi Minanda

Website portofolio statis (HTML, CSS, JavaScript) yang siap di-deploy ke GitHub Pages.

## Struktur

```
portfolio/
├── index.html        Halaman utama
├── css/style.css     Styling
├── js/projects.js    Data proyek (tambah proyek baru di sini)
├── js/main.js        Logika render kartu dan modal detail
└── assets/           Screenshot, foto, dan aset lain
```

## Sebelum publish

1. Ganti `GANTI@email.com` dan `linkedin.com/in/GANTI` di `index.html`.
2. Cek link "Buka aplikasi web" di `js/projects.js` (saat ini `https://app.smartfarm.id`).
3. Tambahkan screenshot ke `assets/`, lalu isi field `image` di `projects.js`, misalnya `"assets/smartfarm-dashboard.png"`.

## Menambah proyek baru

Salin satu objek di array `PROJECTS` pada `js/projects.js`, lalu isi field-nya. Field `hardware` boleh `null` jika proyek tidak memiliki bagian fisik.

## Deploy ke GitHub Pages

1. Buat repo bernama `arbiminanda.github.io` (atau `username.github.io`).
2. Upload seluruh isi folder ini ke branch `main`.
3. Buka Settings → Pages → Source: Deploy from a branch → Branch: `main`, folder `/ (root)`.
4. Website tersedia di `https://arbiminanda.github.io` setelah beberapa menit.

## Catatan privasi

Data pengguna, kredensial, device key, IP address, dan detail paten tidak dimasukkan ke website. Detail hardware ditampilkan pada level umum.

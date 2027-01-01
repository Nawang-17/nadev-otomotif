# NADEV OTOMOTIF

Prototipe antarmuka sistem manajemen bengkel dengan dashboard responsif dan navigasi untuk 13 area kerja.

## Menjalankan

Buka `index.html` langsung di browser. Halaman masuk tersedia di `login.html` dengan akun demo berikut:

- Nama: `Nawang Aditiya`
- Email: `nawang.aditiya@nadev-otomotif.local`
- Kata sandi: `NadevDemo2026`

## Fitur prototipe

- Dashboard ringkasan pendapatan, servis, aktivitas terbaru, dan peringatan stok.
- Navigasi untuk operasional servis, kendaraan, pelanggan, produk, stok, pembelian, kasir, tim, keuangan, laporan, pengguna, dan pengaturan.
- Form tambah data untuk pelanggan, kendaraan, produk, work order, pembelian, transaksi, mekanik, pengguna, dan stok masuk.
- Data yang ditambahkan disimpan pada `localStorage` browser yang sedang digunakan.
- Tampilan desktop dan mobile.
- Menu avatar berisi tombol logout untuk menghapus sesi demo dan kembali ke halaman login.

## Struktur

```text
.
├── index.html
├── login.html
├── dashboard.html
├── pages/
│   ├── dashboard/index.html
│   ├── customers/{index,tambah,detail}.html
│   ├── vehicles/index.html
│   ├── services/{index,tambah,detail}.html
│   ├── products/index.html
│   ├── inventory/index.html
│   ├── suppliers/index.html
│   ├── purchases/index.html
│   ├── transactions/index.html
│   ├── mechanics/index.html
│   ├── finance/index.html
│   ├── reports/index.html
│   ├── users/index.html
│   └── settings/index.html
├── assets/
│   ├── css/{style,dashboard,components,responsive}.css
│   ├── js/{app,auth,dashboard,customers,vehicles,services,products,inventory,
│   │      purchases,transactions,mechanics,finance,reports,settings,suppliers}.js
│   └── images/{logo.svg,icons/}
└── README.md
```

Halaman di folder `pages/` adalah shortcut langsung ke modul yang sama di dashboard utama, sehingga navigasi dan data lokal tetap konsisten. Ini adalah prototipe frontend. Data contoh berada di browser dan belum tersambung ke backend atau basis data bersama.

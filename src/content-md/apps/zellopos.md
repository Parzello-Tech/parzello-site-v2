---
title: "ZelloPOS — Aplikasi Kasir Offline-First Lintas Platform"
publishedAt: "2026-06-14"
summary: "Aplikasi Point of Sale (POS) modern berbasis offline-first untuk Windows & Android. Dibangun dengan Tauri v2 (Rust), SQLite lokal, React 19, Tailwind CSS v4, dan sinkronisasi otomatis ke Supabase."
tag: "POS App"
accent: "green"
images:
    - "/images/projects/zellopos/zellopos_banner.webp"
    - "/images/projects/zellopos/screenshot/login.webp"
    - "/images/projects/zellopos/screenshot/dashboardowner.webp"
    - "/images/projects/zellopos/screenshot/katalogproduk-owner.webp"
    - "/images/projects/zellopos/screenshot/pembayaran-owner.webp"
    - "/images/projects/zellopos/screenshot/struk-owner.webp"
    - "/images/projects/zellopos/screenshot/laporan-owner.webp"
    - "/images/projects/zellopos/screenshot/riwayat-owner.webp"
    - "/images/projects/zellopos/screenshot/dahboard-pelanggan.webp"
team:
    - name: "Muhammad Kholis S.Tr.Kom."
      role: "Founder & Developer"
      avatar: "/images/team/muhammad_kholis.webp"
      linkedIn: "https://www.linkedin.com/in/muhammad-kholis-51ba57195/"
link: "https://zellopos.parzello.my.id/download"
website: "https://zellopos.parzello.my.id/"
privacyPolicy: true
---

## Overview

**ZelloPOS** adalah aplikasi Point of Sale (POS) modern lintas platform berbasis **offline-first** untuk **Windows dan Android**. Dibangun dengan **Tauri v2 (Rust)**, **SQLite lokal**, **React 19**, **Tailwind CSS v4**, dan **shadcn/ui** — dirancang agar transaksi kasir tetap berjalan cepat walau koneksi internet terputus, lalu sinkronisasi otomatis ke **Supabase** saat perangkat kembali online.

- **Website Resmi**: [zellopos.parzello.my.id](https://zellopos.parzello.my.id/)
- **Halaman Download (v0.1.0)**: [zellopos.parzello.my.id/download](https://zellopos.parzello.my.id/download)
- **Repositori GitHub**: [Parzello-Tech/ZelloPOS-Tauri](https://github.com/Parzello-Tech/ZelloPOS-Tauri)

## Fitur Utama

-   **Keranjang & Kasir Cepat**: Pencarian produk instan, produk kustom, diskon per item maupun global (`Rp` / `%`), serta preferensi pajak PPN otomatis per toko.
-   **Tunai, QRIS & Bukti Transfer**: Tampilkan kode QRIS toko saat checkout dan unggah foto bukti bayar dengan kompresi otomatis langsung dari kamera atau galeri.
-   **Hold Bill, Void & Refund**: Tahan tagihan sementara, kelola pembatalan (*void*) dengan alasan & PIN otorisasi, serta retur barang dengan penyesuaian stok otomatis.
-   **Katalog & Mutasi Stok**: Pemotongan stok otomatis saat transaksi, pencatatan restock, stock opname, kartu mutasi stok lengkap, dan peringatan stok menipis.
-   **Multi-Toko, RBAC & PIN Staf**: Kelola beberapa cabang dalam satu akun dengan hak akses Kasir, Supervisor, dan Owner lengkap dengan otorisasi PIN.
-   **Dashboard & Laporan Ekspor**: Pantau omzet harian, produk terlaris, dan rekap metode pembayaran dengan grafik Recharts serta ekspor data pembukuan.

## Arsitektur Offline-First & Sinkronisasi

1.  **Lokal (SQLite Transaksional)**: Setiap transaksi, mutasi stok, dan bukti transfer ditulis langsung ke SQLite lokal sebagai sumber kebenaran utama tanpa menunggu server.
2.  **Antrean (Outbox Sync Queue)**: Transaksi antre otomatis dengan UUID & *idempotency key* untuk mencegah duplikasi serta *retry* otomatis saat sinyal kembali.
3.  **Cloud (Supabase & Storage)**: Sinkronisasi data terpusat untuk multi-cabang, backup bukti transfer, dan akses struk digital publik.

## Integrasi Hardware & Struk Digital

-   **Printer Thermal ESC/POS**: Koneksi USB, LAN (TCP/IP), dan Bluetooth dengan kustomisasi template struk.
-   **Scanner Barcode Ganda**: Mendukung scanner fisik USB/Bluetooth (HID) dan pemindai kamera langsung di Android.
-   **Cash Drawer Otomatis**: Picu pembukaan laci uang otomatis setelah pembayaran tunai atau manual sesuai izin role.
-   **Struk Online Tanpa Login**: Pelanggan cukup scan QR Code dari struk untuk membuka struk digital publik siap cetak PDF.

## Paket Unduhan & Tech Stack

-   **Windows**: Installer NSIS (`2.94 MB`), MSI (`3.86 MB`), dan Portable (`7.38 MB`) — tanpa *bloat* Electron.
-   **Android**: APK Universal (`31.25 MB`) dengan navigasi bawah khusus mobile dan scanner barcode kamera.
-   **Tech Stack**: Tauri v2 (Rust), React 19, Tailwind CSS v4, shadcn/ui, SQLite, Supabase, Recharts.
-   **App ID / Versi**: `com.parzello.pos` · `v0.1.0`
-   **Cocok Untuk**: UMKM, kafe, F&B, toko ritel, dan bisnis multi-cabang.

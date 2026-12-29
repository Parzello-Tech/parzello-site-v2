---
title: "Mengenal Blood: Bahasa Pemrograman Sistem Cepat dengan Typed Effects & Built-in Verification"
summary: "Blood adalah bahasa pemrograman sistem open-source tanpa garbage collector yang menawarkan memory safety tanpa lifetime parameter, typed effects, verifikasi bawaan, hingga ukuran WebAssembly lebih kecil dari Rust."
image: "/images/blog/mengenal-blood-programming-language/cover.webp"
publishedAt: "2026-12-30"
tag: "Programming"
---

## Apa Itu Blood?

**Blood** (`anomalyco/blood`) adalah *systems programming language* modern dengan tagline yang cukup berani: *"a stupidly fast language for building anything."* Bahasa ini dapat dikompilasi langsung ke **native code** maupun **WebAssembly (WASM)**, dan hadir dengan pendekatan yang menarik di antara performa *low-level*, keamanan memori, dan kemudahan pengujian.

Berlisensi **MIT**, Blood dikembangkan secara terbuka di [GitHub `anomalyco/blood`](https://github.com/anomalyco/blood) dengan fokus utama pada kecepatan kompilasi/pengecekan, *typed effects*, serta verifikasi bawaan langsung di dalam ekosistem bahasanya.

<figure>
  <img src="/images/blog/mengenal-blood-programming-language/readme.webp" alt="Tampilan README repositori GitHub anomalyco/blood" />
  <figcaption>Ringkasan fitur dan peringatan pre-alpha dari repositori resmi anomalyco/blood di GitHub.</figcaption>
</figure>

## Kenapa Blood Sedang Ramai Dibicarakan?

Di tengah banyaknya bahasa pemrograman baru yang bermunculan, **Blood** berhasil mencuri perhatian komunitas developer karena beberapa alasan besar:

1. **Dibangun oleh Tim di Balik OpenCode (Anomaly):** Blood dikembangkan oleh **Anomaly**, organisasi yang sudah dikenal luas lewat proyek AI coding agent **OpenCode**. Setiap rilis eksperimental dari tim ini otomatis menjadi sorotan komunitas *open-source*.
2. **Dirancang Khusus untuk Era AI Coding Agent:** Salah satu tesis paling berani dari Blood adalah mengoptimalkan *feedback loop* untuk agen AI — bukan sekadar ergonomi penulisan manusia. Dengan `blood check` inkremental (~0,2 detik di jutaan baris kode) dan `blood test` yang melewati tes tidak terdampak, agen AI dapat memvalidasi perubahan dengan sangat cepat.
3. **Batas Efek Eksplisit (*Typed Effects*):** Karena setiap fungsi wajib menyatakan layanan yang disentuh (seperti *file system*, jaringan, atau *clock*), agen AI maupun developer bisa mengisolasi dan mengganti (*mock*) dependensi eksternal dengan aman saat pengujian tanpa menyentuh I/O sungguhan.
4. **“Memory-Safe Tanpa Lifetime Parameter” & Perbandingan dengan Rust:** Klaim kepemilikan memori tanpa *garbage collector* sekaligus **tanpa kerumitan *lifetime parameter***—ditambah angka modul WebAssembly yang **25–27% lebih kecil dari Rust** setelah `gzip`—memicu rasa penasaran dan diskusi hangat di kalangan developer *systems programming*.
5. **Pendekatan *Batteries Included* yang Ambisius:** Jarang ada bahasa *systems* baru yang langsung memaketkan *native UI*, SQL, HTTP, `@derive`, *property-based testing*, hingga *model checking* dalam satu repositori — sekaligus tetap jujur memasang peringatan besar bahwa proyek ini masih *early pre-alpha*.

## Fitur Utama yang Ditawarkan Blood

Berdasarkan dokumentasi README resminya, berikut hal-hal yang membuat Blood menonjol dibanding bahasa pemrograman sistem lainnya:

### 1. Incremental Checks yang Sangat Cepat
Perintah `blood check` mampu menggunakan ulang hasil pengecekan sebelumnya, sementara `blood test` melewati pengujian yang hasilnya tidak mungkin berubah. Dalam basis kode Blood sendiri yang berukuran **3,6 juta baris**, mengecek perubahan satu baris pada fungsi *compiler* hanya memakan waktu sekitar **0,2 detik**.

### 2. Memory-Safe Tanpa Garbage Collector & Tanpa Lifetime Parameter
Blood memeriksa kepemilikan memori (*ownership*) saat waktu kompilasi (**compile time**) tanpa membutuhkan *garbage collector* dan—yang paling menarik bagi penggemar Rust—**tanpa parameter *lifetime*** yang sering dianggap rumit saat mulai belajar.

### 3. Typed Effects yang Memudahkan Pengujian
Setiap fungsi mencantumkan layanan (*service*/efek) yang digunakannya, seperti sistem berkas (*file system*) atau jam sistem (*clock*). Karena itu, saat menulis pengujian (*test*), Anda dapat mengganti layanan tersebut dengan mudah—dan *compiler* menyelesaikan pemanggilan layanan tersebut pada waktu kompilasi.

### 4. Verifikasi Bawaan (Built-in Verification)
Blood tidak berhenti di *unit test* biasa. Ekosistemnya membawa dua fitur verifikasi langsung:
- **Property-based testing:** Menjalankan tes dengan input yang dibangkitkan otomatis lalu memperkecil (*shrink*) kasus gagal menjadi contoh paling sederhana.
- **Model checking:** Menguji suatu kondisi pada **setiap state yang dapat dijangkau** dari model hingga menggunakan library bawaan `verify`.

### 5. Structured Concurrency
Task di Blood dapat dijalankan secara paralel, saling berlomba (*race*), atau diberi batas waktu (*time limit*). Setiap *scope* menjamin seluruh *task* di dalamnya selesai sebelum fungsi kembali (*return*).

### 6. Compile-Time Code Generation (`@derive`)
Anotasi `@derive` dapat menghasilkan kode untuk **JSON**, antarmuka **command-line (CLI)**, hingga **HTTP** secara otomatis saat kompilasi.

### 7. Batteries Included & Native UI
Repositori resmi Blood sudah menyertakan pustaka bawaan yang lengkap—mulai dari **native UI**, **SQL**, **HTTP**, dan kebutuhan umum lainnya—sehingga tidak perlu merakit terlalu banyak dependensi eksternal sejak awal.

### 8. Ukuran WebAssembly Lebih Kecil
Untuk target WebAssembly, modul benchmark Blood tercatat **25% hingga 27% lebih kecil dibandingkan versi Rust** setelah kompresi `gzip`.

## Ringkasan Cepat

| Aspek | Detail pada Blood |
|---|---|
| **Kategori** | Systems programming language |
| **Target Kompilasi** | Native code & WebAssembly |
| **Manajemen Memori** | Ownership check saat compile time, tanpa GC & tanpa lifetime parameter |
| **Keunggulan Unik** | Typed effects, property-based testing, model checking (`verify`) |
| **Pustaka Bawaan** | Native UI, SQL, HTTP, `@derive` (JSON/CLI/HTTP) |
| **Lisensi** | MIT License |
| **Status Saat Ini** | **Early pre-alpha** |

## Catatan Penting: Masih Early Pre-Alpha

Sebelum terlalu bersemangat memakainya untuk proyek kantor atau klien, README Blood memberikan **peringatan tegas**:

> **Warning:** Blood masih berada pada tahap **early pre-alpha** dan akan banyak berubah tanpa jaminan kompatibilitas mundur (*backward compatibility*) sebelum versi 1.0. *Ownership checker*-nya masih memiliki celah yang diketahui (*known gaps*), serta implementasi kriptografi dan TLS **belum diaudit**. **Jangan gunakan untuk produksi.**

Artinya, waktu terbaik saat ini adalah **bereksperimen, mempelajari konsepnya, atau ikut berkontribusi**—bukan menggantikan stack produksi Anda dulu.

## Kesimpulan

Blood membawa ide-ide yang sangat segar ke dunia bahasa pemrograman sistem: keamanan memori ala *ownership* tanpa beban *lifetime parameter*, *typed effects* yang membuat kode jauh lebih mudah diuji, *model checking* bawaan, hingga performa pengecekan inkremental 0,2 detik di jutaan baris kode. Meski masih *early pre-alpha*, ini salah satu proyek *open-source* yang layak diikuti perkembangannya.

**Sumber:** [github.com/anomalyco/blood](https://github.com/anomalyco/blood)

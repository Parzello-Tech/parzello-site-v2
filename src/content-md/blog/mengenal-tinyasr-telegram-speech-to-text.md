---
title: "Mengenal TinyASR dari Telegram: Speech-to-Text 75 Bahasa yang Hanya ~30 MiB & Jalan Offline"
summary: "TinyASR adalah library dan koleksi model speech-to-text open-source dari Telegram berlisensi Apache 2.0. Hanya ~30–38 MiB per model dengan kuantisasi INT4, mampu berjalan 100% offline di HP, desktop, hingga browser (WebAssembly) — lengkap dengan dukungan Bahasa Indonesia yang akurat."
image: "/images/blog/mengenal-tinyasr-telegram-speech-to-text/cover.webp"
publishedAt: "2026-12-31T17:28:00+07:00"
tag: "AI"
---

## Apa Itu TinyASR?

**TinyASR** (`dkaraush/tinyasr` / `TelegramMessenger/TinyASR`) adalah *library* pengenalan suara (*automatic speech recognition* / ASR) dan koleksi model **open-source** berlisensi **Apache 2.0** yang dirilis oleh **Telegram**. Dibangun dengan **Rust** dan model **Zipformer** berkuantisasi **INT4**, TinyASR menghadirkan akurasi transkripsi multibahasa yang sangat kompetitif dalam ukuran unduhan super kecil — hanya sekitar **30–38 MiB** per paket bahasa.

Berbeda dengan model transkripsi besar yang membutuhkan GPU atau koneksi *cloud* berbayar, TinyASR dirancang agar bisa berjalan **100% offline langsung di perangkat pengguna**: mulai dari *smartphone* Android/iOS, komputer desktop, hingga di dalam **browser via WebAssembly (WASM)** tanpa mengirim data audio ke server mana pun.

## Kenapa TinyASR Sedang Ramai Dibicarakan?

Belakangan ini, TinyASR mencuri perhatian komunitas AI dan developer *mobile* karena berhasil mendobrak anggapan bahwa akurasi *speech-to-text* yang bagus harus selalu memakai model berukuran ratusan megabyte hingga gigabyte:

- **Ukuran Sangat Kecil & Hemat Memori:** Model dikompresi ke **INT4** dengan ukuran unduhan terkompresi (`gzip`) sekitar **30–38 MiB** untuk mencakup **75 bahasa dan varian skrip**, dengan kebutuhan RAM hanya sekitar **100–120 MiB** saat dijalankan.
- **Kecepatan Ekstrem di CPU Tanpa GPU:** Menurut benchmark resmi pada mode *full-context second-pass* (`beam=4`), TinyASR mampu berjalan:
  - **~48× realtime** di Samsung Galaxy Z Fold7 (mobile).
  - **~155× realtime** di Apple Silicon M5 Pro (4 thread).
  - **~65× realtime** di single-threaded WebAssembly (M5 Pro, relaxed SIMD) dan **~90×+** dengan 4 thread di Chrome.
- **Output Siap Pakai (Bukan Sekadar Teks Polos):** Tidak seperti banyak model kecil yang hanya mengeluarkan huruf kecil tanpa tanda baca, TinyASR sudah menghasilkan **tanda baca (punctuation)**, **huruf kapital**, **word timestamps**, serta pemisahan paragraf otomatis untuk teks panjang (>300 karakter) melalui model pendamping `tinypar` (~700 KB).
- **Zero Dependencies & SIMD Lintas Arsitektur:** Ditulis sebagai *library* Rust multi-thread dengan optimasi kernel SIMD untuk **ARM** (`i8mm`, `dotprod`, `NEON`), **x86_64** (`AVX-512 VNNI`, `AVX-VNNI`, `AVX2`, `AVX`), dan **WebAssembly** (`SIMD128`, `Relaxed SIMD`).
- **Terintegrasi Langsung di Telegram:** Kode dan modelnya merupakan fondasi nyata yang digunakan di ekosistem [Telegram-Android](https://github.com/TelegramMessenger/Telegram-Android), termasuk untuk transkripsi pesan suara, *caption* video/audio, dan dikte langsung (*live dictation*).

## Fitur Ekosistem: Streaming, VAD, dan Deteksi Bahasa

TinyASR tidak hanya berisi satu model transkripsi, melainkan satu ekosistem mini yang lengkap untuk aplikasi suara modern:

1. **Streaming + Second Pass:** Mendukung transkripsi *live streaming* dengan pembaruan *real-time* saat kalimat masih diucapkan, lalu menjalankan *second pass* berakurasi lebih tinggi dengan konteks penuh setelah rekaman selesai (memori audio konstan hanya ~2–3 MiB).
2. **Built-in Silero VAD & End-of-Turn Detection:** Sudah menyertakan **Silero VAD** (berlisensi MIT) untuk membedakan suara manusia dari musik, kebisingan, atau jeda hening, serta deteksi akhir giliran bicara (*end-of-turn*).
3. **TinyLID (~4 MiB, 78 Bahasa):** Modul identifikasi bahasa lisan (`tinylid`, berbasis encoder Whisper-tiny 4-bit) lengkap dengan C API terpisah (`include/tinylid.h`). Karena digabungkan dengan Silero VAD, `tinylid` hanya mendengarkan bagian ucapan manusia saja sehingga lebih akurat dan hemat daya.
4. **TinyPar (~700 KB):** Model kecil khusus untuk memecah transkrip panjang (>300 karakter) menjadi paragraf yang rapi dan mudah dibaca.
5. **Checkpoint Float32 & Resep Training Terbuka:** Di Hugging Face, Telegram juga merilis *checkpoint* **float32** (`.safetensors`) untuk 40 model sekaligus resep *fine-tuning*, *checkpoint averaging*, dan *quantization-aware training* (QAT).

## Benchmark: Mengalahkan Model On-Device & Menyaingi Model Raksasa

Pada grafik perbandingan resmi dari repositori `TelegramMessenger/TinyASR`, TinyASR diposisikan melawan berbagai model *on-device* populer (Google ML Kit, Apple Speech, Apple Dictation, Moonshine, Whisper Tiny/Base/Small), model *open-source* berukuran besar (Whisper Large v3/Turbo, Parakeet v3, Qwen3-ASR, omniASR, OWSM v4, GigaAM v2, SenseVoice, Cohere 2), hingga *cloud API*.

<figure>
  <img src="/images/blog/mengenal-tinyasr-telegram-speech-to-text/benchmark.svg" alt="Grafik perbandingan ukuran model dan tingkat kesalahan (error rate) TinyASR dibanding model on-device, model open-source besar, dan cloud API" />
  <figcaption>Perbandingan ukuran unduhan model (skala logaritmik) dan tingkat kesalahan transkripsi TinyASR terhadap berbagai model ASR populer (sumber: TelegramMessenger/TinyASR di Hugging Face).</figcaption>
</figure>

### Performa Bahasa Indonesia & Melayu Sangat Mengesankan!

Kabar baik bagi developer di Indonesia: **Bahasa Indonesia** dan **Bahasa Melayu** hadir bersama dalam satu paket super mungil berukuran hanya **29,9 MiB**! Berikut perbandingan skor *Word Error Rate / Character Error Rate* (WER / CER — makin rendah makin baik) dari tabel benchmark resmi:

| Bahasa | Dataset | TinyASR (29,9 MiB) | Google ML Kit | Apple Dictation |
|---|---|---:|---:|---:|
| **Indonesia** | FLEURS | **5,9 / 1,9** | 10,2 / 4,4 | 7,5 / 4,0 |
| **Indonesia** | Common Voice 17 | **6,3 / 2,3** | 9,9 / 4,9 | 8,2 / 4,0 |
| **Melayu** | FLEURS | **8,5 / 2,5** | — | 13,7 / 5,4 |
| **Melayu** | Common Voice 17 | **4,9 / 1,4** | — | 5,2 / 1,6 |

Di kedua dataset pengujian, **TinyASR mengungguli Google ML Kit dan Apple Dictation secara meyakinkan** untuk Bahasa Indonesia, padahal ukuran modelnya kurang dari 30 MiB dan dapat berjalan offline sepenuhnya.

### Perbandingan Beberapa Bahasa Populer Lainnya

| Paket | Bahasa | FLEURS (TinyASR) | FLEURS (MLKit) | FLEURS (Apple Speech) | FLEURS (Apple Dict) |
|---:|---|---:|---:|---:|---:|
| 31,9 MiB | English | 7,8 / 3,4 | 11,6 / 5,6 | **7,4 / 3,2** | 12,1 / 5,6 |
| 31,9 MiB | Russian | **5,1 / 1,4** | 11,6 / 3,4 | — | 10,8 / 3,0 |
| 29,8 MiB | Arabic | **5,0 / 2,0** | — | — | 19,1 / 6,9 |
| 30,7 MiB | Spanish | 5,7 / 2,0 | 7,4 / 2,9 | **4,9 / 1,9** | 7,6 / 2,7 |
| 36,0 MiB | Korean | 5,5 | 8,2 | **5,3** | 8,5 |
| 37,0 MiB | Japanese (Kanji + Kana) | 7,7 | 11,9 | **6,2** | 9,5 |

## Cara Mencoba & Menggunakannya

Anda bisa langsung mencoba **demo interaktif WebAssembly** di browser tanpa instalasi melalui [dkaraush.github.io/tinyasr/web](https://dkaraush.github.io/tinyasr/web/).

Untuk developer yang ingin mengintegrasikannya sebagai *native library* (C/C++/Rust/Android/iOS):

```bash
git clone https://github.com/dkaraush/tinyasr.git
cd tinyasr
cargo build --release --features c-api
# Hasil build: target/release/libtinyasr.a
# Header C: include/tinyasr.h dan include/tinylid.h
```

Atau mengunduh paket model Bahasa Indonesia/bahasa lain langsung dari Hugging Face:

```bash
# Unduh model runtime INT4 tertentu (misalnya English/Russian/Ukrainian)
hf download TelegramMessenger/TinyASR models/en-ru-uk.tzf.gz --local-dir .
```

## Ringkasan Cepat

| Aspek | Detail pada TinyASR |
|---|---|
| **Pengembang** | Telegram (`dkaraush/tinyasr`) |
| **Arsitektur** | Zipformer transducer (kuantisasi INT4) |
| **Ukuran Model** | ~30–38 MiB terkompresi (Bahasa Indonesia + Melayu: 29,9 MiB) |
| **Cakupan Bahasa** | 75 bahasa & varian skrip (+ `tinylid` 78 bahasa) |
| **Kebutuhan Memori** | ~100–120 MiB RAM (tanpa GPU) |
| **Platform** | Android, iOS, Desktop (Rust/C API), Browser (WebAssembly) |
| **Lisensi** | Apache License 2.0 (training utama di YODAS v3 CC BY 3.0) |
| **Fitur Bawaan** | Punctuation, kapitalisasi, word timestamps, Silero VAD, `tinypar`, `tinylid` |

## Kesimpulan

**TinyASR** adalah terobosan besar untuk *on-device AI*. Bagi developer yang sedang membangun aplikasi pencatat suara, *live caption*, asisten *offline-first*, atau fitur dikte privat tanpa biaya API *cloud*, kombinasi ukuran **~30 MiB**, performa **Rust + SIMD/WASM**, lisensi **Apache 2.0**, dan akurasi **Bahasa Indonesia** yang unggul menjadikan TinyASR sangat layak untuk dicoba hari ini.

---

## Sumber & Referensi

- **GitHub Resmi:** [github.com/dkaraush/tinyasr](https://github.com/dkaraush/tinyasr)
- **Hugging Face (Model & Checkpoint):** [huggingface.co/TelegramMessenger/TinyASR](https://huggingface.co/TelegramMessenger/TinyASR)
- **Live WebAssembly Demo:** [dkaraush.github.io/tinyasr/web](https://dkaraush.github.io/tinyasr/web/)
- **Benchmark Lengkap:** [dkaraush.github.io/tinyasr/benchmark.html](https://dkaraush.github.io/tinyasr/benchmark.html)
- **Artikel Pendukung:** [mindstudio.ai/blog/tiny-asr-telegram-speech-to-text](https://www.mindstudio.ai/blog/tiny-asr-telegram-speech-to-text)

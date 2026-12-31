---
title: "Meet TinyASR by Telegram: 75-Language Speech-to-Text at Just ~30 MiB & Fully Offline"
summary: "TinyASR is an open-source speech-to-text library and model collection by Telegram under the Apache 2.0 license. At just ~30–38 MiB per model with INT4 quantization, it runs 100% offline on phones, desktops, and browsers (WebAssembly) — with accurate Indonesian support."
image: "/images/blog/mengenal-tinyasr-telegram-speech-to-text/cover.webp"
publishedAt: "2026-12-31T17:28:00+07:00"
tag: "AI"
---

## What Is TinyASR?

**TinyASR** (`dkaraush/tinyasr` / `TelegramMessenger/TinyASR`) is an **open-source** automatic speech recognition (ASR) library and model collection released by **Telegram** under the **Apache 2.0** license. Built with **Rust** and **INT4-quantized Zipformer** models, TinyASR delivers highly competitive multilingual transcription accuracy in a remarkably small download — only around **30–38 MiB** per language pack.

Unlike large transcription models that require GPUs or paid cloud APIs, TinyASR is designed to run **100% offline directly on the user's device**: from Android/iOS smartphones and desktop computers to inside the **browser via WebAssembly (WASM)** without sending audio data to any server.

## Why Is Everyone Talking About TinyASR?

TinyASR has quickly caught the attention of the AI and mobile development community because it challenges the assumption that accurate speech-to-text requires hundreds of megabytes or gigabytes of model weights:

- **Ultra-Compact & Memory Efficient:** Models are compressed to **INT4** with a `gzip`-compressed download of roughly **30–38 MiB** covering **75 languages and script variants**, using only about **100–120 MiB of RAM** at runtime.
- **Blazing CPU Speed Without a GPU:** According to official benchmarks in *full-context second-pass* mode (`beam=4`), TinyASR runs at:
  - **~48× realtime** on a Samsung Galaxy Z Fold7 (mobile).
  - **~155× realtime** on Apple Silicon M5 Pro (4 threads).
  - **~65× realtime** in single-threaded WebAssembly (M5 Pro, relaxed SIMD) and **~90×+** with 4 threads in Chrome.
- **Production-Ready Output (Not Just Raw Text):** Unlike many small models that emit lowercase unpunctuated text, TinyASR outputs **punctuation**, **capitalization**, **word timestamps**, and automatic paragraph splitting for long transcripts (>300 characters) via its companion `tinypar` model (~700 KB).
- **Zero Dependencies & Cross-Architecture SIMD:** Written as a multi-threaded Rust library with hand-tuned SIMD kernels for **ARM** (`i8mm`, `dotprod`, `NEON`), **x86_64** (`AVX-512 VNNI`, `AVX-VNNI`, `AVX2`, `AVX`), and **WebAssembly** (`SIMD128`, `Relaxed SIMD`).
- **Battle-Tested Inside Telegram:** The code and models form the real-world foundation used in the [Telegram-Android](https://github.com/TelegramMessenger/Telegram-Android) ecosystem, including voice message transcription, video/audio captions, and live dictation.

## Ecosystem Features: Streaming, VAD, and Language Detection

TinyASR is more than a single transcription model — it is a complete mini ecosystem for modern voice applications:

1. **Streaming + Second Pass:** Supports *live streaming* transcription with real-time updates while you speak, followed by a higher-accuracy full-context *second pass* once recording ends (constant audio buffer of only ~2–3 MiB).
2. **Built-in Silero VAD & End-of-Turn Detection:** Bundles **Silero VAD** (MIT license) to separate human speech from music, noise, or silence, along with *end-of-turn* detection.
3. **TinyLID (~4 MiB, 78 Languages):** A spoken language identification module (`tinylid`, built on a 4-bit Whisper-tiny encoder) with a standalone C API (`include/tinylid.h`). Paired with Silero VAD, `tinylid` listens only to actual speech segments for better accuracy and lower power use.
4. **TinyPar (~700 KB):** A tiny companion model that breaks long transcripts (>300 characters) into clean, readable paragraphs.
5. **Float32 Checkpoints & Open Training Recipes:** On Hugging Face, Telegram also publishes **float32** checkpoints (`.safetensors`) for 40 models along with recipes for *fine-tuning*, *checkpoint averaging*, and *quantization-aware training* (QAT).

## Benchmarks: Beating On-Device Models & Rivaling Giants

In the official comparison chart from the `TelegramMessenger/TinyASR` repository, TinyASR is benchmarked against popular *on-device* models (Google ML Kit, Apple Speech, Apple Dictation, Moonshine, Whisper Tiny/Base/Small), large *open-source* models (Whisper Large v3/Turbo, Parakeet v3, Qwen3-ASR, omniASR, OWSM v4, GigaAM v2, SenseVoice, Cohere 2), and *cloud APIs*.

<figure>
  <img src="/images/blog/mengenal-tinyasr-telegram-speech-to-text/benchmark.svg" alt="Chart comparing model size and error rate of TinyASR against on-device models, large open-source models, and cloud APIs" />
  <figcaption>Model download size (log scale) vs. transcription error rate of TinyASR compared with popular ASR models (source: TelegramMessenger/TinyASR on Hugging Face).</figcaption>
</figure>

### Impressive Indonesian & Malay Performance!

Great news for Southeast Asian developers: **Indonesian** and **Malay** ship together in a single tiny **29.9 MiB** package! Here are the official *Word Error Rate / Character Error Rate* (WER / CER — lower is better) scores:

| Language | Dataset | TinyASR (29.9 MiB) | Google ML Kit | Apple Dictation |
|---|---|---:|---:|---:|
| **Indonesian** | FLEURS | **5.9 / 1.9** | 10.2 / 4.4 | 7.5 / 4.0 |
| **Indonesian** | Common Voice 17 | **6.3 / 2.3** | 9.9 / 4.9 | 8.2 / 4.0 |
| **Malay** | FLEURS | **8.5 / 2.5** | — | 13.7 / 5.4 |
| **Malay** | Common Voice 17 | **4.9 / 1.4** | — | 5.2 / 1.6 |

On both datasets, **TinyASR decisively outperforms Google ML Kit and Apple Dictation** for Indonesian, while taking less than 30 MiB and running completely offline.

### Comparison Across Other Popular Languages

| Pack Size | Language | FLEURS (TinyASR) | FLEURS (MLKit) | FLEURS (Apple Speech) | FLEURS (Apple Dict) |
|---:|---|---:|---:|---:|---:|
| 31.9 MiB | English | 7.8 / 3.4 | 11.6 / 5.6 | **7.4 / 3.2** | 12.1 / 5.6 |
| 31.9 MiB | Russian | **5.1 / 1.4** | 11.6 / 3.4 | — | 10.8 / 3.0 |
| 29.8 MiB | Arabic | **5.0 / 2.0** | — | — | 19.1 / 6.9 |
| 30.7 MiB | Spanish | 5.7 / 2.0 | 7.4 / 2.9 | **4.9 / 1.9** | 7.6 / 2.7 |
| 36.0 MiB | Korean | 5.5 | 8.2 | **5.3** | 8.5 |
| 37.0 MiB | Japanese (Kanji + Kana) | 7.7 | 11.9 | **6.2** | 9.5 |

## How to Try & Use It

You can try the **interactive WebAssembly demo** right in your browser with no installation at [dkaraush.github.io/tinyasr/web](https://dkaraush.github.io/tinyasr/web/).

For developers integrating it as a *native library* (C/C++/Rust/Android/iOS):

```bash
git clone https://github.com/dkaraush/tinyasr.git
cd tinyasr
cargo build --release --features c-api
# Build output: target/release/libtinyasr.a
# C headers: include/tinyasr.h and include/tinylid.h
```

Or download a language model pack directly from Hugging Face:

```bash
# Download a specific INT4 runtime model (e.g., English/Russian/Ukrainian)
hf download TelegramMessenger/TinyASR models/en-ru-uk.tzf.gz --local-dir .
```

## Quick Summary

| Aspect | TinyASR Details |
|---|---|
| **Developer** | Telegram (`dkaraush/tinyasr`) |
| **Architecture** | Zipformer transducer (INT4 quantized) |
| **Model Size** | ~30–38 MiB compressed (Indonesian + Malay: 29.9 MiB) |
| **Language Coverage** | 75 languages & script variants (+ `tinylid` 78 languages) |
| **Memory Footprint** | ~100–120 MiB RAM (no GPU required) |
| **Platforms** | Android, iOS, Desktop (Rust/C API), Browser (WebAssembly) |
| **License** | Apache License 2.0 (primarily trained on YODAS v3 CC BY 3.0) |
| **Built-in Features** | Punctuation, capitalization, word timestamps, Silero VAD, `tinypar`, `tinylid` |

## Conclusion

**TinyASR** is a major leap forward for *on-device AI*. If you are building voice note apps, *live captions*, *offline-first* assistants, or private dictation without cloud API bills, the combination of **~30 MiB** size, **Rust + SIMD/WASM** performance, **Apache 2.0** licensing, and strong **Indonesian** accuracy makes TinyASR well worth trying today.

---

## Sources & References

- **Official GitHub:** [github.com/dkaraush/tinyasr](https://github.com/dkaraush/tinyasr)
- **Hugging Face (Models & Checkpoints):** [huggingface.co/TelegramMessenger/TinyASR](https://huggingface.co/TelegramMessenger/TinyASR)
- **Live WebAssembly Demo:** [dkaraush.github.io/tinyasr/web](https://dkaraush.github.io/tinyasr/web/)
- **Full Benchmarks:** [dkaraush.github.io/tinyasr/benchmark.html](https://dkaraush.github.io/tinyasr/benchmark.html)
- **Supporting Article:** [mindstudio.ai/blog/tiny-asr-telegram-speech-to-text](https://www.mindstudio.ai/blog/tiny-asr-telegram-speech-to-text)

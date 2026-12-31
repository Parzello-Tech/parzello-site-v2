---
title: "Why Are So Many Major Brands Switching & Rebuilding Software in Rust?"
summary: "From Cloudflare, Discord, and Figma to modern tools like uv, Ruff, and Biome — here is why Rust has become the go-to choice for rebuilding software to be lighter, faster, and safer."
image: "/images/blog/kenapa-brand-besar-beralih-ke-rust/cover.webp"
publishedAt: "2026-12-29"
tag: "Rust"
---

## The “Rewrite It in Rust” Trend Is No Longer Just a Meme

A few years ago, the phrase *“rewrite it in Rust”* was often brushed off as a developer joke. Heading into **2024–2026**, however, it has evolved into a **serious engineering strategy** adopted by major tech companies and *developer tooling* creators alike.

From global cloud infrastructure to desktop apps and *CLI tooling*, Rust has become the top choice when teams want to slash RAM usage, eliminate *garbage collector* pauses, and improve memory safety without sacrificing performance.

<figure>
  <img src="/images/blog/kenapa-brand-besar-beralih-ke-rust/rust-logo.webp" alt="Official Rust programming language logo" style="max-width: 180px; border: none; background: transparent;" />
  <figcaption>Official logo of the Rust programming language (rust-lang.org).</figcaption>
</figure>

## Major Brands & Tools Adopting / Rebuilding in Rust

### 1. Cloudflare — Replacing NGINX with Rust
Handling a massive share of global internet traffic, Cloudflare rebuilt core parts of its *proxy* architecture (**FL2**) from NGINX and LuaJIT to Rust. The result is a safer, more efficient networking pipeline capable of handling millions of requests per second with low latency.

### 2. Discord — Keeping Real-Time Latency Stable
Discord migrated critical backend services (such as *Read States*) to avoid *latency spikes* caused by *garbage collection*. Without a GC runtime, memory usage became far more predictable and stable for millions of concurrent users.

### 3. Figma — Native Performance Inside the Browser
Figma combines Rust/WebAssembly with high-performance backend services to keep its collaborative design canvas as responsive as a native desktop app while running directly in the browser.

### 4. The Python & JavaScript Tooling Revolution (`uv`, `Ruff`, `Biome`)
The shift millions of developers feel every single day is happening in *developer tools*:
- **`uv` (Astral):** A Rust-based replacement for `pip` & `virtualenv` that runs **10× to 100× faster**.
- **`Ruff` (Astral):** A blazing-fast Python linter & formatter in a single Rust binary replacing multiple separate tools.
- **`Biome`:** A Rust-based JavaScript/TypeScript/JSON formatter & linter toolchain executing in milliseconds.

## 5 Main Reasons Teams Choose Rust for Rebuilds

1. **Native Performance Without Garbage Collection:** Rust compiles directly to *machine code* with no GC, eliminating unexpected pauses and lowering CPU overhead.
2. **Lower RAM Usage (Smaller Cloud Bills):** At scale, cutting memory and CPU footprint directly translates into lower monthly cloud/server costs.
3. **Compile-Time Memory Safety:** Rust prevents classic bugs such as *null pointer dereferences*, *use-after-free*, and *data races* at compile time — aligning with memory-safety recommendations from global cybersecurity agencies.
4. **Single Lightweight Binary:** No heavy runtime needed at deployment; ideal for *CLIs*, edge servers, and desktop apps.
5. **AI Accelerates Migration:** Modern AI coding agents reduce the friction of mapping and migrating legacy code (like C/C++ or heavy backends) into clean Rust.

## Summary: When Is Rust the Right Choice?

| Scenario | Is Rust a Good Fit? |
|---|---|
| High-traffic, latency-sensitive backend/proxy | **Excellent fit** |
| CLIs, linters, formatters, and build tools | **Excellent fit** |
| Lightweight desktop apps (e.g. **Tauri v2**) | **Excellent fit** |
| Heavy WebAssembly modules in the browser | **Excellent fit** |
| Rapid MVP prototypes / simple business CRUD | Usually faster with TS/Go/PHP/Python first |

## Our Experience at Parzello Tech

At **Parzello Tech**, we experienced Rust's benefits firsthand while building **[ZelloPOS](https://www.parzello.my.id/apps/zellopos)** with **Tauri v2 (Rust)**, local SQLite, and React. Compared to Electron-based approaches that bundle a full browser engine in every install, a Tauri + Rust app feels dramatically **lighter, faster to launch, and easier on RAM** on retail POS terminals and mid-range laptops.

## Conclusion

Rust does not replace every language — JavaScript/TypeScript, Python, PHP, and Dart remain hard to beat for UI velocity and business product iteration. But when teams start chasing **extreme speed, RAM efficiency, memory safety, and compact binary sizes**, Rust is now the most rational choice for both greenfield builds and *rebuilds*.

**Looking to build a lightweight desktop app or high-performance system for your business?** The **Parzello Tech** team can help you pick the right architecture. [Discuss your project →](https://www.parzello.my.id/about)

---

## Sources & References

- **Rust Official:** [rust-lang.org](https://www.rust-lang.org/) · [github.com/rust-lang/rust](https://github.com/rust-lang/rust)
- **Case Studies & Tools:** [Cloudflare Blog (Pingora / FL2)](https://blog.cloudflare.com/) · [Discord Engineering](https://discord.com/blog/why-discord-is-switching-from-go-to-rust) · [Figma Blog](https://www.figma.com/blog/rust-in-production-at-figma/) · [Astral (`uv` & `Ruff`)](https://astral.sh/) · [Biome](https://biomejs.dev/)
- **Tauri Framework:** [tauri.app](https://tauri.app/)

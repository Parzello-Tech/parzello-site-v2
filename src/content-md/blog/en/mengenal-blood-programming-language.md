---
title: "Meet Blood: A Fast Systems Programming Language with Typed Effects & Built-in Verification"
summary: "Blood is an open-source systems programming language without a garbage collector that offers memory safety without lifetime parameters, typed effects, built-in verification, and smaller WebAssembly output than Rust."
image: "/images/blog/mengenal-blood-programming-language/cover.webp"
publishedAt: "2026-12-30"
tag: "Programming"
---

## What Is Blood?

**Blood** (`anomalyco/blood`) is a modern *systems programming language* with a bold tagline: *"a stupidly fast language for building anything."* It compiles directly to **native code** and **WebAssembly (WASM)**, offering an intriguing balance of *low-level* performance, memory safety, and testability.

Licensed under **MIT**, Blood is developed in the open at [GitHub `anomalyco/blood`](https://github.com/anomalyco/blood) with a focus on incremental compile/check speed, *typed effects*, and verification built right into the language ecosystem.

<figure>
  <img src="/images/blog/mengenal-blood-programming-language/readme.webp" alt="GitHub README view of anomalyco/blood repository" />
  <figcaption>Feature overview and early pre-alpha warning from the official anomalyco/blood GitHub repository.</figcaption>
</figure>

## Why Is Everyone Talking About Blood?

Among the many new languages appearing each year, **Blood** has stood out to the developer community for several big reasons:

1. **Built by the Team Behind OpenCode (Anomaly):** Blood is developed by **Anomaly**, the organization widely known for the AI coding agent **OpenCode**. Any experimental release from this team immediately draws open-source attention.
2. **Designed for the Era of AI Coding Agents:** One of Blood's boldest theses is optimizing the *feedback loop* for AI agents — not just human ergonomics. With incremental `blood check` (~0.2 seconds across millions of lines) and `blood test` skipping unaffected tests, agents can validate changes remarkably fast.
3. **Explicit Effect Boundaries (*Typed Effects*):** Because every function declares the services it touches (such as *file system*, network, or *clock*), both AI agents and developers can safely isolate and mock external dependencies in tests without touching real I/O.
4. **"Memory-Safe Without Lifetime Parameters" & Rust Comparisons:** Ownership checks without a *garbage collector* and **without *lifetime parameter* complexity** — plus WebAssembly modules that are **25–27% smaller than Rust** after `gzip` — have sparked lively discussion among systems programmers.
5. **Ambitious *Batteries Included* Approach:** Few new systems languages bundle *native UI*, SQL, HTTP, `@derive`, *property-based testing*, and *model checking* in one repository — while still honestly posting a prominent *early pre-alpha* warning.

## Key Features Offered by Blood

Based on its official README documentation, here is what sets Blood apart from other systems programming languages:

### 1. Extremely Fast Incremental Checks
`blood check` reuses previous check results, while `blood test` skips tests whose outcomes cannot change. Inside Blood's own **3.6 million line** codebase, checking a single-line change in a compiler function takes only about **0.2 seconds**.

### 2. Memory-Safe Without Garbage Collection or Lifetime Parameters
Blood verifies memory *ownership* at **compile time** without requiring a *garbage collector* and — notably for Rust fans — **without *lifetime* parameters**, which are often considered the steepest part of learning Rust.

### 3. Typed Effects for Easier Testing
Every function declares the services/effects it uses, such as the *file system* or system *clock*. When writing tests, you can swap those services out effortlessly — and the compiler resolves service calls at compile time.

### 4. Built-in Verification
Blood goes beyond regular *unit tests* with two built-in verification tools:
- **Property-based testing:** Runs tests with automatically generated inputs and *shrinks* failing cases to the smallest reproducible example.
- **Model checking:** Checks conditions across **every reachable state** of a model using the built-in `verify` library.

### 5. Structured Concurrency
Tasks in Blood can run in parallel, *race* each other, or be bounded by a *time limit*. Every scope guarantees all spawned tasks complete before the function returns.

### 6. Compile-Time Code Generation (`@derive`)
The `@derive` annotation automatically generates code for **JSON**, **command-line (CLI)** interfaces, and **HTTP** at compile time.

### 7. Batteries Included & Native UI
The official Blood repository ships with comprehensive built-in libraries — including **native UI**, **SQL**, **HTTP**, and common utilities — reducing the need to assemble many third-party dependencies early on.

### 8. Smaller WebAssembly Output
For WebAssembly targets, Blood benchmark modules are reported to be **25% to 27% smaller than Rust** after `gzip` compression.

## Quick Summary

| Aspect | Blood Details |
|---|---|
| **Category** | Systems programming language |
| **Compile Targets** | Native code & WebAssembly |
| **Memory Management** | Compile-time ownership check, no GC & no lifetime parameters |
| **Unique Strengths** | Typed effects, property-based testing, model checking (`verify`) |
| **Built-in Libraries** | Native UI, SQL, HTTP, `@derive` (JSON/CLI/HTTP) |
| **License** | MIT License |
| **Current Status** | **Early pre-alpha** |

## Important Note: Still Early Pre-Alpha

Before getting too excited about using it for client or production work, the Blood README gives a **clear warning**:

> **Warning:** Blood is still in **early pre-alpha** and will change significantly without *backward compatibility* guarantees before 1.0. Its *ownership checker* still has *known gaps*, and its cryptography and TLS implementations are **unaudited**. **Do not use in production.**

In short, now is a great time to **experiment, learn its concepts, or contribute** — not to replace your production stack yet.

## Conclusion

Blood brings genuinely fresh ideas to systems programming: ownership-based memory safety without *lifetime parameter* overhead, *typed effects* that make code far easier to test, built-in *model checking*, and 0.2-second incremental checks across millions of lines. Even though it is still *early pre-alpha*, it is one of the most interesting open-source projects to watch.

**Source:** [github.com/anomalyco/blood](https://github.com/anomalyco/blood)

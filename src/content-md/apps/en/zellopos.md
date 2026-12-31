---
title: "ZelloPOS — Cross-Platform Offline-First POS App"
publishedAt: "2026-06-14"
summary: "A modern offline-first Point of Sale (POS) app for Windows & Android. Built with Tauri v2 (Rust), local SQLite, React 19, Tailwind CSS v4, and automatic Supabase sync."
tag: "POS App"
accent: "green"
---

## Overview

**ZelloPOS** is a modern, cross-platform **offline-first** Point of Sale (POS) application for **Windows and Android**. Built with **Tauri v2 (Rust)**, **local SQLite**, **React 19**, **Tailwind CSS v4**, and **shadcn/ui** — designed so cashier transactions stay fast even when the internet drops, then automatically sync to **Supabase** once the device reconnects.

- **Official Website**: [zellopos.parzello.my.id](https://zellopos.parzello.my.id/)
- **Download Page (v0.1.0)**: [zellopos.parzello.my.id/download](https://zellopos.parzello.my.id/download)
- **GitHub Repository**: [Parzello-Tech/ZelloPOS-Tauri](https://github.com/Parzello-Tech/ZelloPOS-Tauri)

## Key Features

-   **Fast Cart & Checkout**: Instant product search, custom items, per-item or global discounts (`Rp` / `%`), and configurable VAT/tax preferences per store.
-   **Cash, QRIS & Transfer Proofs**: Display the store's QRIS code at checkout and upload compressed payment proof photos straight from the camera or gallery.
-   **Hold Bill, Void & Refund**: Hold bills temporarily, manage cancellations (*void*) with reasons and PIN authorization, and process returns with automatic stock adjustments.
-   **Catalog & Stock Mutations**: Automatic stock deduction per sale, restock logging, stock opname, complete stock movement ledgers, and low-stock alerts.
-   **Multi-Store, RBAC & Staff PINs**: Manage multiple branches under one account with Cashier, Supervisor, and Owner permissions backed by PIN authorization.
-   **Dashboard & Exportable Reports**: Track daily revenue, best-selling items, and payment method breakdowns with Recharts graphs and bookkeeping exports.

## Offline-First & Sync Architecture

1.  **Local (Transactional SQLite)**: Every sale, stock mutation, and transfer proof writes directly to local SQLite as the single source of truth without waiting for a server.
2.  **Queue (Outbox Sync Queue)**: Transactions queue automatically with UUID & *idempotency keys* to prevent duplicates and *retry* automatically once connectivity returns.
3.  **Cloud (Supabase & Storage)**: Centralized multi-branch sync, payment proof backups, and public digital receipt access.

## Hardware Integration & Digital Receipts

-   **ESC/POS Thermal Printers**: USB, LAN (TCP/IP), and Bluetooth connectivity with customizable receipt templates.
-   **Dual Barcode Scanners**: Supports physical USB/Bluetooth (HID) scanners and built-in camera scanning on Android.
-   **Automatic Cash Drawer**: Automatically triggers the cash drawer on cash checkout or manually based on role permissions.
-   **Login-Free Online Receipts**: Customers simply scan the receipt QR code to open a print-ready PDF digital receipt.

## Downloads & Tech Stack

-   **Windows**: NSIS Installer (`2.94 MB`), MSI (`3.86 MB`), and Portable (`7.38 MB`) — zero Electron *bloat*.
-   **Android**: Universal APK (`31.25 MB`) with mobile-tailored bottom navigation and camera barcode scanner.
-   **Tech Stack**: Tauri v2 (Rust), React 19, Tailwind CSS v4, shadcn/ui, SQLite, Supabase, Recharts.
-   **App ID / Version**: `com.parzello.pos` · `v0.1.0`
-   **Best For**: SMEs, cafés, F&B, retail shops, and multi-branch businesses.

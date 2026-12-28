export interface ContentEntry {
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  image?: string;
  tag?: string;
}

export interface PrivacyPolicyEntry {
  slug: string;
  title: string;
  summary: string;
  updatedAt: string;
}

export const blogPosts: ContentEntry[] = [
  {
    slug: "otomatisasi-tanpa-batas-yuk-kenalan-dengan-n8n",
    title: "Otomatisasi Tanpa Batas: Yuk Kenalan Dengan N8N",
    summary:
      "n8n adalah tool otomatisasi workflow open-source, self-hosted, dan tanpa kode yang membantu Anda menghubungkan lebih dari 500 aplikasi.",
    publishedAt: "2025-11-03",
    image: "/images/blog/otomatisasi-tanpa-batas-panduan-cepat-mengenal-n8n/cover.webp",
    tag: "n8n",
  },
];

export const workProjects: ContentEntry[] = [
  {
    slug: "e-konsul-digital-consultation-platform",
    title: "E-Konsul — Digital Consultation Platform",
    summary:
      "Platform konsultasi digital yang memudahkan mahasiswa dan dosen untuk terhubung secara online melalui antarmuka modern, fitur chat real-time, serta sistem manajemen jadwal dan bimbingan yang efisien.",
    publishedAt: "2025-11-02",
    image: "/images/projects/ekonsul/ekonsul1.png",
  },
];

export const appItems: ContentEntry[] = [
  {
    slug: "centrepoint",
    title: "Centrepoint — UKM POLICY Mobile App",
    summary:
      "Aplikasi mobile resmi UKM POLICY berbasis Flutter dengan desain Neo-Brutalism — manajemen absensi QR, keuangan kas, poin partisipasi, berita, dan panel admin dalam satu platform.",
    publishedAt: "2024-11-20",
    image: "/images/projects/centrepoint/centrepoint_banner.png",
    tag: "Mobile App",
  },
  {
    slug: "zellopos",
    title: "ZelloPOS — Aplikasi Kasir Modern untuk UMKM",
    summary:
      "Aplikasi kasir (POS) modern berbasis Android & tablet untuk UMKM, F&B, dan retail — transaksi cepat, aman, dan ergonomis, serta mudah digunakan.",
    publishedAt: "2026-06-14",
    image: "/images/projects/zellopos/zellopos_banner.png",
    tag: "POS App",
  },
];

export const privacyPolicies: PrivacyPolicyEntry[] = [
  {
    slug: "centrepoint",
    title: "Centrepoint (UKM POLICY)",
    summary: "Kebijakan Privasi untuk Centrepoint (UKM POLICY)",
    updatedAt: "2026-06-21",
  },
  {
    slug: "e-konsul",
    title: "E-Konsul — Digital Consultation Platform",
    summary: "Kebijakan Privasi untuk E-Konsul — Digital Consultation Platform",
    updatedAt: "2026-06-21",
  },
  {
    slug: "emter",
    title: "EMTER — Emergency Center",
    summary: "Kebijakan Privasi untuk EMTER — Emergency Center",
    updatedAt: "2026-06-21",
  },
  {
    slug: "food-habit-tracker",
    title: "Food Habit Tracker",
    summary: "Kebijakan Privasi untuk Food Habit Tracker",
    updatedAt: "2026-08-22",
  },
  {
    slug: "ticzy",
    title: "Ticzy",
    summary: "Kebijakan Privasi untuk Ticzy",
    updatedAt: "2026-06-21",
  },
  {
    slug: "zellopos",
    title: "ZelloPOS",
    summary: "Kebijakan Privasi untuk ZelloPOS",
    updatedAt: "2026-06-21",
  },
];

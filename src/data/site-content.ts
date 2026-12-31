export interface TeamMember {
  name: string;
  role: string;
  avatar: string;
  linkedIn?: string;
}

export interface ContentEntry {
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  image?: string;
  images?: string[];
  tag?: string;
  link?: string;
  playStore?: string;
  website?: string;
  privacyPolicy?: boolean;
  techStack?: string[];
  highlights?: string[];
  featured?: boolean;
  team?: TeamMember[];
}

export interface PrivacyPolicyEntry {
  slug: string;
  title: string;
  summary: string;
  updatedAt: string;
}

export const whatsappNumber = "6285161787501";
export const whatsappMessage = "Halo Tim *Parzello Tech*, saya ingin konsultasi proyek.";
export const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

export const blogPosts: ContentEntry[] = [
  {
    slug: "mengenal-tinyasr-telegram-speech-to-text",
    title:
      "Mengenal TinyASR dari Telegram: Speech-to-Text 75 Bahasa yang Hanya ~30 MiB & Jalan Offline",
    summary:
      "TinyASR adalah library dan koleksi model speech-to-text open-source dari Telegram berlisensi Apache 2.0. Hanya ~30–38 MiB per model dengan kuantisasi INT4, mampu berjalan 100% offline di HP, desktop, hingga browser (WebAssembly) — lengkap dengan dukungan Bahasa Indonesia yang akurat.",
    publishedAt: "2026-12-31T17:28:00+07:00",
    image: "/images/blog/mengenal-tinyasr-telegram-speech-to-text/cover.webp",
    tag: "AI",
    team: [
      {
        name: "Parzello Tech",
        role: "Editorial Team",
        avatar: "/images/parzello.webp",
        linkedIn: "https://www.linkedin.com/company/parzello-tech/",
      },
    ],
  },
  {
    slug: "mengenal-blood-programming-language",
    title:
      "Mengenal Blood: Bahasa Pemrograman Sistem Cepat dengan Typed Effects & Built-in Verification",
    summary:
      "Blood adalah bahasa pemrograman sistem open-source tanpa garbage collector yang menawarkan memory safety tanpa lifetime parameter, typed effects, verifikasi bawaan, hingga ukuran WebAssembly lebih kecil dari Rust.",
    publishedAt: "2026-12-30T00:35:00+07:00",
    image: "/images/blog/mengenal-blood-programming-language/cover.webp",
    tag: "Programming",
    team: [
      {
        name: "Parzello Tech",
        role: "Editorial Team",
        avatar: "/images/parzello.webp",
        linkedIn: "https://www.linkedin.com/company/parzello-tech/",
      },
    ],
  },
  {
    slug: "kenapa-brand-besar-beralih-ke-rust",
    title: "Kenapa Banyak Brand Besar Beralih & Rebuild Software ke Rust?",
    summary:
      "Dari Cloudflare, Discord, Figma, hingga tool modern seperti uv, Ruff, dan Biome — ini alasan mengapa Rust menjadi pilihan utama untuk membangun ulang software agar jauh lebih ringan, kencang, dan aman.",
    publishedAt: "2026-12-29T00:41:00+07:00",
    image: "/images/blog/kenapa-brand-besar-beralih-ke-rust/cover.webp",
    tag: "Rust",
    team: [
      {
        name: "Parzello Tech",
        role: "Editorial Team",
        avatar: "/images/parzello.webp",
        linkedIn: "https://www.linkedin.com/company/parzello-tech/",
      },
    ],
  },
  {
    slug: "mengenal-zword-reverse-engineering-ai-agents",
    title:
      "Mengenal Zword: Engine Reverse Engineering Berbasis Rust yang Dibangun untuk AI Agents",
    summary:
      "Zword adalah engine reverse engineering open-source berbasis Rust dengan dukungan CLI dan MCP server native yang mampu men-decompile seluruh binary dalam hitungan detik—39× lebih cepat dan 36× lebih hemat RAM dibanding Ghidra.",
    publishedAt: "2026-12-28T00:57:00+07:00",
    image: "/images/blog/mengenal-zword-reverse-engineering-ai-agents/cover.webp",
    tag: "Reverse Engineering",
    team: [
      {
        name: "Parzello Tech",
        role: "Editorial Team",
        avatar: "/images/parzello.webp",
        linkedIn: "https://www.linkedin.com/company/parzello-tech/",
      },
    ],
  },
  {
    slug: "otomatisasi-tanpa-batas-yuk-kenalan-dengan-n8n",
    title: "Otomatisasi Tanpa Batas: Yuk Kenalan Dengan N8N",
    summary:
      "n8n adalah tool otomatisasi workflow open-source, self-hosted, dan tanpa kode yang membantu Anda menghubungkan lebih dari 500 aplikasi.",
    publishedAt: "2025-11-03T09:00:00+07:00",
    image: "/images/blog/otomatisasi-tanpa-batas-panduan-cepat-mengenal-n8n/cover.webp",
    tag: "n8n",
    team: [
      {
        name: "Parzello Tech",
        role: "Editorial Team",
        avatar: "/images/parzello.webp",
        linkedIn: "https://www.linkedin.com/company/parzello-tech/",
      },
    ],
  },
];

export const workProjects: ContentEntry[] = [
  {
    slug: "sistem-erp-pt-semadam",
    title: "PT Semadam ERP System",
    summary:
      "Sistem Enterprise Resource Planning (ERP) berbasis web untuk PT Semadam yang mengintegrasikan inventori, transaksi, logistik gudang, produksi harian, dan pelaporan berbasis peran.",
    publishedAt: "2026-01-01",
    image: "/images/projects/portfolio/erp-pt-semadam.webp",
    images: ["/images/projects/portfolio/erp-pt-semadam.webp"],
    tag: "ERP System",
    featured: true,
    highlights: [
      "Manajemen inventori & logistik gudang",
      "Pencatatan produksi & transaksi harian",
      "Pelaporan analitik berbasis peran",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind", "Supabase"],
    link: "https://kholis.parzello.my.id/projects/it/sistem-erp-pt-semadam",
    team: [
      {
        name: "Muhammad Kholis S.Tr.Kom.",
        role: "Fullstack Developer",
        avatar: "/images/team/muhammad_kholis.webp",
        linkedIn: "https://www.linkedin.com/in/muhammad-kholis-51ba57195/",
      },
      {
        name: "Parzello Tech",
        role: "Development Team",
        avatar: "/images/parzello.webp",
        linkedIn: "https://www.linkedin.com/company/parzello-tech/",
      },
    ],
  },
  {
    slug: "e-konsul-digital-consultation-platform",
    title: "E-Konsul — Digital Consultation Platform",
    summary:
      "Platform konsultasi digital yang memudahkan mahasiswa dan dosen untuk terhubung secara online melalui antarmuka modern, fitur chat real-time, serta sistem manajemen jadwal dan bimbingan yang efisien.",
    publishedAt: "2025-11-02",
    image: "/images/projects/ekonsul/ekonsul1.webp",
    images: ["/images/projects/ekonsul/ekonsul1.webp"],
    tag: "Web Platform",
    featured: true,
    highlights: [
      "Chat real-time mahasiswa & dosen",
      "Manajemen jadwal & sesi bimbingan",
      "Antarmuka web & mobile responsif",
    ],
    techStack: ["Flutter", "Firebase", "React", "Tailwind"],
    link: "https://kholis.parzello.my.id/projects/it/e-konsul-pnl",
    team: [
      {
        name: "Muhammad Kholis S.Tr.Kom.",
        role: "Fullstack Developer",
        avatar: "/images/team/muhammad_kholis.webp",
        linkedIn: "https://www.linkedin.com/in/muhammad-kholis-51ba57195/",
      },
      {
        name: "Parzello Tech",
        role: "Development Team",
        avatar: "/images/parzello.webp",
        linkedIn: "https://www.linkedin.com/company/parzello-tech/",
      },
    ],
  },
  {
    slug: "parzello-website",
    title: "Parzello Digital Agency Website",
    summary:
      "Website resmi digital agency Parzello Tech yang menampilkan layanan, studi kasus, dan desain antarmuka berorientasi konversi.",
    publishedAt: "2025-01-01",
    image: "/images/projects/portfolio/parzello-website.webp",
    images: ["/images/projects/portfolio/parzello-website.webp"],
    tag: "Web Development",
    highlights: [
      "Showcase layanan & studi kasus klien",
      "Desain antarmuka berorientasi konversi",
      "Transisi halus & optimasi SEO",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind"],
    link: "https://kholis.parzello.my.id/projects/it/parzello-website",
    team: [
      {
        name: "Muhammad Kholis S.Tr.Kom.",
        role: "Frontend Developer",
        avatar: "/images/team/muhammad_kholis.webp",
        linkedIn: "https://www.linkedin.com/in/muhammad-kholis-51ba57195/",
      },
    ],
  },
  {
    slug: "centrepoint",
    title: "Centrepoint — UKM POLICY Mobile App",
    summary:
      "Aplikasi mobile resmi UKM POLICY berbasis Flutter dengan desain Neo-Brutalism — manajemen absensi QR, keuangan kas, poin partisipasi, berita, dan panel admin dalam satu platform.",
    publishedAt: "2024-11-20",
    image: "/images/projects/centrepoint/centrepoint_banner.webp",
    images: ["/images/projects/centrepoint/centrepoint_banner.webp"],
    tag: "Mobile App",
    privacyPolicy: true,
    highlights: [
      "Absensi QR & poin partisipasi anggota",
      "Manajemen keuangan kas & berita",
      "Panel admin & desain Neo-Brutalism",
    ],
    techStack: ["Flutter", "Dart", "Firebase"],
    link: "https://kholis.parzello.my.id/projects/it/centrepoint-policy-app",
    team: [
      {
        name: "Muhammad Kholis S.Tr.Kom.",
        role: "Mobile Developer",
        avatar: "/images/team/muhammad_kholis.webp",
        linkedIn: "https://www.linkedin.com/in/muhammad-kholis-51ba57195/",
      },
    ],
  },
  {
    slug: "ukm-policy-website",
    title: "UKM POLICY Official Website",
    summary:
      "Website resmi responsif untuk Politeknik Linux Community (UKM POLICY) yang mendukung pengelolaan konten event, artikel, dan organisasi secara dinamis.",
    publishedAt: "2024-01-01",
    image: "/images/projects/portfolio/ukm-policy-website.webp",
    images: ["/images/projects/portfolio/ukm-policy-website.webp"],
    tag: "Web Platform",
    highlights: [
      "Manajemen event & artikel dinamis",
      "Profil organisasi UKM POLICY",
      "Tampilan responsif desktop & mobile",
    ],
    techStack: ["Next.js", "React", "Tailwind"],
    link: "https://kholis.parzello.my.id/projects/it/ukm-policy-website",
    team: [
      {
        name: "Muhammad Kholis S.Tr.Kom.",
        role: "Web Developer",
        avatar: "/images/team/muhammad_kholis.webp",
        linkedIn: "https://www.linkedin.com/in/muhammad-kholis-51ba57195/",
      },
    ],
  },
  {
    slug: "emergency-center-emter",
    title: "Emergency Center (EMTER)",
    summary:
      "Aplikasi mobile tanggap darurat dengan fitur chat real-time, peta lokasi langsung (live location), dan panggilan cepat satu ketukan.",
    publishedAt: "2024-01-01",
    image: "/images/projects/portfolio/emter.webp",
    images: ["/images/projects/portfolio/emter.webp"],
    tag: "Mobile App",
    highlights: [
      "Chat darurat real-time",
      "Peta lokasi langsung (live location)",
      "Panggilan cepat satu ketukan",
    ],
    techStack: ["Flutter", "Dart", "Firebase"],
    link: "https://kholis.parzello.my.id/projects/it/emergency-center-emter",
    team: [
      {
        name: "Muhammad Kholis S.Tr.Kom.",
        role: "Mobile Developer",
        avatar: "/images/team/muhammad_kholis.webp",
        linkedIn: "https://www.linkedin.com/in/muhammad-kholis-51ba57195/",
      },
    ],
  },
  {
    slug: "sipaling-delivery",
    title: "Sipaling Delivery App",
    summary:
      "Aplikasi mobile layanan pengantaran berbasis Flutter yang berfokus pada pola UI/UX bersih, modern, dan alur pemesanan yang mulus.",
    publishedAt: "2023-01-01",
    image: "/images/projects/portfolio/sipaling-delivery.webp",
    images: ["/images/projects/portfolio/sipaling-delivery.webp"],
    tag: "Mobile App",
    highlights: [
      "UI/UX pengantaran bersih & modern",
      "Alur pemesanan cepat & ringkas",
      "Komponen mobile responsif",
    ],
    techStack: ["Flutter", "Dart"],
    link: "https://kholis.parzello.my.id/projects/it/sipaling-delivery",
    team: [
      {
        name: "Muhammad Kholis S.Tr.Kom.",
        role: "Mobile Developer",
        avatar: "/images/team/muhammad_kholis.webp",
        linkedIn: "https://www.linkedin.com/in/muhammad-kholis-51ba57195/",
      },
    ],
  },
];

export const appItems: ContentEntry[] = [
  {
    slug: "zellopos",
    title: "ZelloPOS — Aplikasi Kasir Offline-First Lintas Platform",
    summary:
      "Aplikasi Point of Sale (POS) modern berbasis offline-first untuk Windows & Android. Dibangun dengan Tauri v2 (Rust), SQLite lokal, React 19, Tailwind CSS v4, dan sinkronisasi otomatis ke Supabase.",
    publishedAt: "2026-06-14",
    image: "/images/projects/zellopos/zellopos_banner.webp",
    images: [
      "/images/projects/zellopos/zellopos_banner.webp",
      "/images/projects/zellopos/screenshot/login.webp",
      "/images/projects/zellopos/screenshot/dashboardowner.webp",
      "/images/projects/zellopos/screenshot/katalogproduk-owner.webp",
      "/images/projects/zellopos/screenshot/pembayaran-owner.webp",
      "/images/projects/zellopos/screenshot/struk-owner.webp",
      "/images/projects/zellopos/screenshot/laporan-owner.webp",
      "/images/projects/zellopos/screenshot/riwayat-owner.webp",
      "/images/projects/zellopos/screenshot/dahboard-pelanggan.webp",
    ],
    tag: "POS App",
    link: "https://zellopos.parzello.my.id/download",
    playStore: "https://play.google.com/store/apps/details?id=com.parzello.pos_mobile",
    website: "https://zellopos.parzello.my.id/",
    privacyPolicy: true,
    techStack: ["Tauri v2", "Rust", "React 19", "Tailwind v4", "SQLite", "Supabase"],
    team: [
      {
        name: "Muhammad Kholis S.Tr.Kom.",
        role: "Founder & Developer",
        avatar: "/images/team/muhammad_kholis.webp",
        linkedIn: "https://www.linkedin.com/in/muhammad-kholis-51ba57195/",
      },
    ],
  },
  {
    slug: "ticzy",
    title: "Ticzy: Keuangan — Catat Keuangan Multi-Buku",
    summary:
      "Asisten keuangan pribadi yang simpel dan elegan — fitur multi-buku, mode offline cerdas, sinkronisasi cloud otomatis, laporan saldo real-time, serta ekspor/impor CSV & Excel.",
    publishedAt: "2026-06-21",
    image: "/images/projects/ticzy/ticzy_banner.webp",
    images: ["/images/projects/ticzy/ticzy_banner.webp"],
    tag: "Finance App",
    link: "https://play.google.com/store/apps/details?id=com.parzello.ticzy.finance",
    playStore: "https://play.google.com/store/apps/details?id=com.parzello.ticzy.finance",
    privacyPolicy: true,
    techStack: ["Flutter", "Dart", "SQLite", "Supabase"],
    team: [
      {
        name: "Muhammad Kholis S.Tr.Kom.",
        role: "Founder & Developer",
        avatar: "/images/team/muhammad_kholis.webp",
        linkedIn: "https://www.linkedin.com/in/muhammad-kholis-51ba57195/",
      },
    ],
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

export const servicesData = [
  {
    title: "Mobile App Development",
    description:
      "Pengembangan aplikasi mobile (Android & iOS) yang interaktif, ergonomis, dan berkinerja tinggi menggunakan Flutter dan Dart.",
    icon: "smartphone" as const,
  },
  {
    title: "Web Engineering",
    description:
      "Rekayasa web modern berbasis Next.js, Astro, React, dan TypeScript yang responsif, cepat, SEO-friendly, serta berkinerja optimal.",
    icon: "globe" as const,
  },
  {
    title: "Integrasi & Otomatisasi",
    description:
      "Integrasi database cloud (Supabase/Firebase) dan otomatisasi workflow bisnis menggunakan API kustom maupun pipeline n8n.",
    icon: "workflow" as const,
  },
  {
    title: "UI/UX & Creative Assets",
    description:
      "Perancangan antarmuka pengguna yang estetik, sistematis, dan user-centric di Figma, serta pembuatan aset multimedia pendukung.",
    icon: "layout" as const,
  },
];

export const whyChooseData = [
  {
    number: "01",
    title: "Teknologi Modern",
    description:
      "Kami menggunakan teknologi dan framework terdepan seperti Next.js, Astro, dan Flutter untuk menghasilkan aplikasi yang cepat, aman, dan mudah diskalakan.",
  },
  {
    number: "02",
    title: "Desain Premium",
    description:
      "Setiap piksel dan interaksi dirancang dengan sangat hati-hati, memastikan visual yang memukau dan pengalaman pengguna yang luar biasa.",
  },
  {
    number: "03",
    title: "Kerja Sama Fleksibel",
    description:
      "Kami mengedepankan komunikasi transparan, pengembangan iteratif (agile), serta dukungan berkelanjutan pasca-rilis untuk kesuksesan jangka panjang.",
  },
];

export const teamData = [
  {
    name: "Muhammad Kholis S.Tr.Kom.",
    role: "Founder & Lead Developer",
    avatar: "/images/team/muhammad_kholis.webp",
    description:
      "Flutter & Web Developer yang passionate dalam membangun aplikasi modern. Mahasiswa Teknik Informatika PNL dengan fokus pada software development dan teknologi kreatif.",
    profileLink: "https://kholis.parzello.my.id/",
  },
];

export const aboutData = {
  experiences: [
    {
      company: "ZelloPOS",
      timeframe: "2026",
      role: "In-house Digital Product",
      achievements: [
        "Masalah: UMKM ritel sering kehilangan penjualan saat internet terputus dan kesulitan melacak inventaris stok secara manual.",
        "Solusi: ZelloPOS menyediakan mode transaksi offline penuh agar operasional kasir tetap berjalan tanpa koneksi, dikombinasikan dengan sinkronisasi inventaris real-time terotomatisasi untuk meminimalkan selisih stok.",
      ],
    },
    {
      company: "ERP PT Semadam",
      timeframe: "2026",
      role: "Enterprise Software Solution",
      achievements: [
        "Masalah: Proses pencatatan logistik kelapa sawit dan pembukuan arus kas yang terfragmentasi menghambat efisiensi operasional.",
        "Solusi: Membangun sistem ERP kustom berbasis web terintegrasi yang menyatukan logistik gudang, pencatatan produksi harian, pembukuan keuangan otomatis, serta dasbor analitik real-time.",
      ],
    },
  ],
  testimonial: {
    quote:
      "Sistem ERP yang dibangun oleh Parzello Tech sangat mempermudah pemantauan hasil produksi kelapa sawit dan logistik harian kami. Semua data kini terintegrasi secara real-time dan transparan.",
    author: "PT Semadam",
    role: "Perkebunan & Pengolahan Kelapa Sawit",
  },
  mission: [
    {
      name: "Visi Kami",
      description:
        "Menjadi penyedia solusi digital terpercaya yang menggabungkan inovasi desain dan keunggulan rekayasa teknologi untuk membantu transformasi bisnis di era digital.",
    },
    {
      name: "Nilai Utama",
      description:
        "Fokus pada pengalaman pengguna (user experience), keandalan sistem, penulisan kode yang bersih dan terstruktur (clean code), serta komunikasi transparan dengan mitra.",
    },
  ],
  skills: [
    {
      title: "Mobile App Development",
      description:
        "Merancang dan mengembangkan aplikasi mobile lintas platform (Android, iOS, tablet) dengan performa tinggi dan antarmuka ergonomis.",
      tags: ["Flutter", "Dart"],
    },
    {
      title: "Web & Backend Engineering",
      description:
        "Membangun website modern, sistem logistik, RESTful API, dan arsitektur database cloud/serverless yang andal dan aman.",
      tags: ["Next.js", "Astro", "JavaScript", "PHP", "Python", "Firebase", "Supabase", "SQLite"],
    },
    {
      title: "UI/UX & Multimedia Design",
      description:
        "Menerjemahkan kebutuhan bisnis menjadi wireframe fungsional, prototipe interaktif di Figma, serta aset multimedia 3D/visual.",
      tags: ["Figma", "Photoshop", "Premiere Pro", "Blender", "Canva"],
    },
  ],
};

export const galleryImages = [
  {
    src: "/images/blog/otomatisasi-tanpa-batas-panduan-cepat-mengenal-n8n/cover.webp",
    alt: "Otomatisasi Tanpa Batas dengan n8n",
    caption: "Blog Cover — n8n Automation",
  },
  {
    src: "/images/projects/zellopos/zellopos_banner.webp",
    alt: "ZelloPOS Banner",
    caption: "ZelloPOS — Aplikasi Kasir Modern",
  },
  {
    src: "/images/projects/centrepoint/centrepoint_banner.webp",
    alt: "Centrepoint Banner",
    caption: "Centrepoint — UKM POLICY Mobile App",
  },
  {
    src: "/images/projects/ekonsul/ekonsul1.webp",
    alt: "E-Konsul Platform",
    caption: "E-Konsul — Digital Consultation Platform",
  },
];

export const siteConfig = {
  baseURL: "https://www.parzello.my.id",
  name: "Parzello Tech",
  role: "Startup & Digital Agency",
  email: "parzello.dev@gmail.com",
  alternateEmail: "parzivalxdd@gmail.com",
  avatar: "/images/parzello.webp",
  location: "Asia/Jakarta",
  languages: ["English", "Bahasa"],
  googleAnalyticsId: "G-JL9RRRRGL2",
  bingVerification: "30BD65AAD27CC080B1E5BBC64EEBF292",
  schema: {
    type: "Organization" as const,
    name: "Parzello Tech",
    description:
      "Parzello Tech adalah startup sekaligus digital agency yang berfokus pada pengembangan aplikasi dan solusi digital yang intuitif, efisien, dan relevan untuk kehidupan modern.",
    foundingDate: "2025-04",
    email: "parzello.dev@gmail.com",
    logo: "/images/parzello.webp",
  },
  sameAs: {
    instagram: "https://www.instagram.com/parzello.tech",
    github: "https://github.com/Parzello-Tech",
    linkedin: "https://www.linkedin.com/company/parzello-tech/",
  },
  routes: {
    "/": true,
    "/about": true,
    "/work": true,
    "/apps": true,
    "/blog": true,
    "/gallery": true,
    "/data-deletion": true,
  },
} as const;

export const pagesSeo = {
  home: {
    path: "/",
    label: "Beranda",
    labelEn: "Home",
    title: "Parzello Tech | Solusi Web, Mobile & ERP Enterprise",
    titleEn: "Parzello Tech | Web, Mobile & Enterprise ERP Solutions",
    description:
      "Kami membangun aplikasi mobile, sistem bisnis terintegrasi, dan otomatisasi workflow dari POS ritel hingga ERP perusahaan.",
    descriptionEn:
      "We build mobile apps, integrated business systems, and workflow automation from retail POS to enterprise ERP.",
    image: "/images/og/home.jpg",
  },
  about: {
    path: "/about",
    label: "Tentang",
    labelEn: "About",
    title: "Tentang – Parzello Tech",
    titleEn: "About – Parzello Tech",
    description:
      "Parzello Tech membangun aplikasi mobile dan sistem bisnis untuk UMKM hingga perusahaan — dari POS ritel sampai ERP terintegrasi.",
    descriptionEn:
      "Parzello Tech builds mobile apps and business systems for SMEs to enterprises — from retail POS to integrated ERP.",
    image: "/images/og/home.jpg",
  },
  work: {
    path: "/work",
    label: "Proyek",
    labelEn: "Projects",
    title: "Proyek – Parzello Tech",
    titleEn: "Projects – Parzello Tech",
    description: "Proyek desain dan pengembangan perangkat lunak oleh Parzello Tech.",
    descriptionEn: "Design and software development projects by Parzello Tech.",
    image: "/images/og/home.jpg",
  },
  apps: {
    path: "/apps",
    label: "Apps",
    labelEn: "Apps",
    title: "Apps – Parzello Tech",
    titleEn: "Apps – Parzello Tech",
    description: "Aplikasi dan produk digital yang dibangun dan dirilis oleh Parzello Tech.",
    descriptionEn: "Applications and digital products built and shipped by Parzello Tech.",
    image: "/images/og/home.jpg",
  },
  blog: {
    path: "/blog",
    label: "Blog",
    labelEn: "Blog",
    title: "Blog Parzello Tech",
    titleEn: "Parzello Tech Blog",
    description: "Baca artikel terbaru seputar teknologi, rekayasa perangkat lunak, dan produk dari Parzello Tech.",
    descriptionEn: "Read what Parzello Tech has been exploring and building recently.",
    image: "/images/og/home.jpg",
  },
  gallery: {
    path: "/gallery",
    label: "Galeri",
    labelEn: "Gallery",
    title: "Galeri Foto – Parzello Tech",
    titleEn: "Photo Gallery – Parzello Tech",
    description: "Koleksi visual produk, proyek, dan artikel dari Parzello Tech.",
    descriptionEn: "A visual collection of products, projects, and articles by Parzello Tech.",
    image: "/images/og/home.jpg",
  },
  dataDeletion: {
    path: "/data-deletion",
    label: "Hapus Data",
    labelEn: "Data Deletion",
    title: "Penghapusan Akun & Data (Data Deletion Instructions) — Parzello Tech",
    titleEn: "Account & Data Deletion Instructions — Parzello Tech",
    description:
      "Panduan dan instruksi resmi untuk meminta penghapusan akun serta seluruh data terkait dari aplikasi Parzello Tech.",
    descriptionEn:
      "Official guide and instructions for requesting deletion of your account and all associated data from Parzello Tech apps.",
    image: "/images/og/home.jpg",
  },
} as const;

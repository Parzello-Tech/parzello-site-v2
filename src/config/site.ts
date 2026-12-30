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
    label: "Home",
    title: "Parzello Tech | Solusi Web, Mobile & ERP Enterprise",
    description:
      "Kami membangun aplikasi mobile, sistem bisnis terintegrasi, dan otomatisasi workflow dari POS ritel hingga ERP perusahaan.",
    image: "/images/og/home.jpg",
  },
  about: {
    path: "/about",
    label: "About",
    title: "About – Parzello Tech",
    description:
      "Parzello Tech membangun aplikasi mobile dan sistem bisnis untuk UMKM hingga perusahaan — dari POS ritel sampai ERP terintegrasi.",
    image: "/images/og/home.jpg",
  },
  work: {
    path: "/work",
    label: "Work",
    title: "Projects – Parzello Tech",
    description: "Design and dev projects by Parzello Tech",
    image: "/images/og/home.jpg",
  },
  apps: {
    path: "/apps",
    label: "Apps",
    title: "Apps – Parzello Tech",
    description: "Aplikasi dan produk digital yang dibangun dan dirilis oleh Parzello Tech",
    image: "/images/og/home.jpg",
  },
  blog: {
    path: "/blog",
    label: "Blog",
    title: "Parzello Tech Blog",
    description: "Read what Parzello Tech has been up to recently",
    image: "/images/og/home.jpg",
  },
  gallery: {
    path: "/gallery",
    label: "Gallery",
    title: "Photo gallery – Parzello Tech",
    description: "A photo collection by Parzello Tech",
    image: "/images/og/home.jpg",
  },
  dataDeletion: {
    path: "/data-deletion",
    label: "Data Deletion",
    title: "Penghapusan Akun & Data (Data Deletion Instructions) — Parzello Tech",
    description:
      "Panduan dan instruksi resmi untuk meminta penghapusan akun serta seluruh data terkait dari aplikasi Parzello Tech.",
    image: "/images/og/home.jpg",
  },
} as const;

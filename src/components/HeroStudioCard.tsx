import { useEffect, useState } from 'react';
import type { IconType } from 'react-icons';
import { FaFlutter } from 'react-icons/fa6';
import { HiArrowRight, HiOutlineRocketLaunch } from 'react-icons/hi2';
import {
  PiDeviceMobileDuotone,
  PiFlowArrowDuotone,
  PiGlobeDuotone,
  PiPaletteDuotone,
} from 'react-icons/pi';
import {
  SiAstro,
  SiBlender,
  SiDart,
  SiFigma,
  SiFirebase,
  SiN8N,
  SiNextdotjs,
  SiPython,
  SiReact,
  SiSqlite,
  SiSupabase,
  SiTypescript,
} from 'react-icons/si';
import { siteConfig } from '@/config/site';

interface TagItem {
  name: string;
  icon: IconType;
}

interface TabItem {
  id: string;
  label: string;
  title: { id: string; en: string };
  href: string;
  description: { id: string; en: string };
  tags: TagItem[];
  icon: IconType;
}

const tabs: TabItem[] = [
  {
    id: 'mobile',
    label: 'Mobile',
    title: { id: 'Mobile App Development', en: 'Mobile App Development' },
    href: '/apps',
    description: {
      id: 'Aplikasi mobile lintas platform Android & iOS yang cepat, offline-first, dan ergonomis seperti ZelloPOS.',
      en: 'Fast, offline-first, and ergonomic cross-platform Android & iOS mobile apps like ZelloPOS.',
    },
    tags: [
      { name: 'Flutter', icon: FaFlutter },
      { name: 'Dart', icon: SiDart },
      { name: 'SQLite', icon: SiSqlite },
      { name: 'Firebase', icon: SiFirebase },
    ],
    icon: PiDeviceMobileDuotone,
  },
  {
    id: 'web',
    label: 'Web',
    title: { id: 'Web Engineering & ERP', en: 'Web Engineering & ERP' },
    href: '/work',
    description: {
      id: 'Portal web modern, dashboard analitik, dan sistem ERP kustom berbasis cloud yang responsif dan SEO-friendly.',
      en: 'Modern web portals, analytics dashboards, and custom cloud ERP systems built for speed and SEO.',
    },
    tags: [
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'Astro', icon: SiAstro },
      { name: 'React', icon: SiReact },
      { name: 'TypeScript', icon: SiTypescript },
    ],
    icon: PiGlobeDuotone,
  },
  {
    id: 'auto',
    label: 'Auto',
    title: { id: 'Integrasi & Otomatisasi', en: 'Integration & Automation' },
    href: '/blog',
    description: {
      id: 'Integrasi API kustom, database cloud/serverless, dan otomatisasi alur kerja bisnis menggunakan n8n.',
      en: 'Custom API integration, cloud/serverless databases, and business workflow automation with n8n.',
    },
    tags: [
      { name: 'n8n', icon: SiN8N },
      { name: 'Supabase', icon: SiSupabase },
      { name: 'Python', icon: SiPython },
    ],
    icon: PiFlowArrowDuotone,
  },
  {
    id: 'design',
    label: 'Design',
    title: { id: 'UI/UX & Brand System', en: 'UI/UX & Brand System' },
    href: '/gallery',
    description: {
      id: 'Wireframe fungsional, design system terstruktur, prototipe interaktif di Figma, serta aset visual produk.',
      en: 'Functional wireframes, structured design systems, interactive Figma prototypes, and product visuals.',
    },
    tags: [
      { name: 'Figma', icon: SiFigma },
      { name: 'Blender', icon: SiBlender },
      { name: 'UI/UX', icon: PiPaletteDuotone },
    ],
    icon: PiPaletteDuotone,
  },
];

export function HeroStudioCard() {
  const [activeId, setActiveId] = useState(tabs[0].id);
  const [lang, setLang] = useState<'id' | 'en'>('id');

  useEffect(() => {
    try {
      setLang(localStorage.getItem('lang') === 'en' ? 'en' : 'id');
    } catch {}
    const onLang = (e: Event) => {
      const next = (e as CustomEvent<{ lang?: string }>).detail?.lang;
      if (next === 'en' || next === 'id') setLang(next);
    };
    window.addEventListener('langchange', onLang);
    return () => window.removeEventListener('langchange', onLang);
  }, []);

  const current = tabs.find((t) => t.id === activeId) ?? tabs[0];
  const ActiveIcon = current.icon;

  return (
    <div className="overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-xs">
      {/* Identity header */}
      <div className="flex items-center gap-3.5 p-4">
        <img
          src={siteConfig.avatar}
          alt={siteConfig.name}
          className="size-12 shrink-0 rounded-full border object-cover"
        />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{siteConfig.name}</p>
          <p className="truncate text-xs text-muted-foreground">@parzello.tech • Studio</p>
          <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-muted-foreground">
            <HiOutlineRocketLaunch className="size-3" />
            Product Studio &amp; Digital Agency
          </p>
        </div>
      </div>

      {/* 4-tab bar */}
      <div className="grid grid-cols-4 border-y bg-muted/30" role="tablist" aria-label="Layanan utama">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(tab.id)}
              className={`relative flex flex-col items-center gap-1 px-2 py-2.5 text-[11px] font-medium transition-colors ${
                isActive
                  ? 'bg-background text-foreground'
                  : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground'
              }`}
            >
              <Icon className={`size-4 ${isActive ? 'text-emerald-600 dark:text-emerald-400' : ''}`} />
              <span>{tab.label}</span>
              {isActive && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-foreground" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      {/* Tab detail content */}
      <div className="space-y-3 p-4" role="tabpanel">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-sm font-semibold">
            <ActiveIcon className="size-4 text-emerald-600 dark:text-emerald-400" />
            <span>{current.title[lang]}</span>
          </div>
          <a
            href={current.href}
            className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            {lang === 'en' ? 'View work' : 'Lihat karya'}
            <HiArrowRight className="size-3" />
          </a>
        </div>

        <p className="text-xs leading-relaxed text-muted-foreground">{current.description[lang]}</p>

        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {current.tags.map((tag) => {
            const TagIcon = tag.icon;
            return (
              <span
                key={tag.name}
                className="inline-flex items-center gap-1.5 rounded-md border bg-muted/50 px-2 py-0.5 text-[11px] font-medium text-foreground/85"
              >
                <TagIcon className="size-3 text-muted-foreground" />
                <span>{tag.name}</span>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

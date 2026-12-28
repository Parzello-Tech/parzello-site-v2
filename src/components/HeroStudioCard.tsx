import { useEffect, useState } from 'react';
import { HiArrowUpRight } from 'react-icons/hi2';

interface CapabilityItem {
  index: string;
  title: { id: string; en: string };
  summary: { id: string; en: string };
  href: string;
}

const capabilities: CapabilityItem[] = [
  {
    index: '01',
    title: { id: 'Mobile Apps', en: 'Mobile Apps' },
    summary: {
      id: 'Android & iOS offline-first seperti ZelloPOS',
      en: 'Offline-first Android & iOS apps like ZelloPOS',
    },
    href: '/apps',
  },
  {
    index: '02',
    title: { id: 'Web & ERP', en: 'Web & ERP' },
    summary: {
      id: 'Portal web, dashboard, dan sistem cloud kustom',
      en: 'Web portals, dashboards, and custom cloud systems',
    },
    href: '/work',
  },
  {
    index: '03',
    title: { id: 'Automation', en: 'Automation' },
    summary: {
      id: 'Integrasi API dan alur kerja bisnis otomatis',
      en: 'API integrations and automated business workflows',
    },
    href: '/blog',
  },
  {
    index: '04',
    title: { id: 'UI/UX & Brand', en: 'UI/UX & Brand' },
    summary: {
      id: 'Design system, prototipe, dan visual produk',
      en: 'Design systems, prototypes, and product visuals',
    },
    href: '/gallery',
  },
];

export function HeroStudioCard() {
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

  return (
    <div className="overflow-hidden rounded-2xl border bg-card text-card-foreground">
      <div className="flex items-center justify-between border-b px-5 py-3">
        <span className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
          {lang === 'en' ? 'Capabilities' : 'Kapabilitas'}
        </span>
        <span className="font-mono text-[11px] text-muted-foreground">01—04</span>
      </div>

      <nav aria-label={lang === 'en' ? 'Core capabilities' : 'Layanan utama'} className="divide-y">
        {capabilities.map((item) => (
          <a
            key={item.index}
            href={item.href}
            className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-muted/40"
          >
            <div className="flex min-w-0 items-baseline gap-3.5">
              <span className="font-mono text-[11px] text-muted-foreground/70">{item.index}</span>
              <div className="min-w-0">
                <p className="text-sm font-medium tracking-tight text-foreground">
                  {item.title[lang]}
                </p>
                <p className="truncate text-xs text-muted-foreground">{item.summary[lang]}</p>
              </div>
            </div>
            <HiArrowUpRight
              className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
              aria-hidden="true"
            />
          </a>
        ))}
      </nav>
    </div>
  );
}

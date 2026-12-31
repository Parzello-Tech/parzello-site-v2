import { useEffect, useState } from 'react';
import type { IconType } from 'react-icons';
import { FaFlutter } from 'react-icons/fa6';
import { PiPaletteDuotone } from 'react-icons/pi';
import {
  SiAstro,
  SiBlender,
  SiDart,
  SiFigma,
  SiFirebase,
  SiJavascript,
  SiN8N,
  SiNextdotjs,
  SiPhp,
  SiPython,
  SiReact,
  SiSqlite,
  SiSupabase,
  SiTypescript,
} from 'react-icons/si';

type Category = 'all' | 'dev' | 'design' | 'infra';

interface ToolItem {
  name: string;
  category: Exclude<Category, 'all'>;
  icon: IconType;
}

const filters: { id: Category; label: { id: string; en: string } }[] = [
  { id: 'all', label: { id: 'Semua', en: 'All' } },
  { id: 'dev', label: { id: 'IT & Dev', en: 'IT & Dev' } },
  { id: 'design', label: { id: 'Desain', en: 'Design' } },
  { id: 'infra', label: { id: 'Cloud & Auto', en: 'Cloud & Auto' } },
];

const tools: ToolItem[] = [
  { name: 'Flutter', category: 'dev', icon: FaFlutter },
  { name: 'Dart', category: 'dev', icon: SiDart },
  { name: 'Next.js', category: 'dev', icon: SiNextdotjs },
  { name: 'Astro', category: 'dev', icon: SiAstro },
  { name: 'React', category: 'dev', icon: SiReact },
  { name: 'TypeScript', category: 'dev', icon: SiTypescript },
  { name: 'JavaScript', category: 'dev', icon: SiJavascript },
  { name: 'Python', category: 'dev', icon: SiPython },
  { name: 'PHP', category: 'dev', icon: SiPhp },
  { name: 'Supabase', category: 'infra', icon: SiSupabase },
  { name: 'Firebase', category: 'infra', icon: SiFirebase },
  { name: 'SQLite', category: 'infra', icon: SiSqlite },
  { name: 'n8n', category: 'infra', icon: SiN8N },
  { name: 'Figma', category: 'design', icon: SiFigma },
  { name: 'Blender', category: 'design', icon: SiBlender },
  { name: 'Canva', category: 'design', icon: PiPaletteDuotone },
];

export function ToolsSection() {
  const [selected, setSelected] = useState<Category>('all');
  const [lang, setLang] = useState<'id' | 'en'>('id');

  useEffect(() => {
    const docLang = document.documentElement.lang;
    setLang(docLang === 'en' ? 'en' : 'id');
    const onLang = (e: Event) => {
      const next = (e as CustomEvent<{ lang?: string }>).detail?.lang;
      if (next === 'en' || next === 'id') setLang(next);
    };
    window.addEventListener('langchange', onLang);
    return () => window.removeEventListener('langchange', onLang);
  }, []);

  const visible = selected === 'all' ? tools : tools.filter((t) => t.category === selected);
  const mobileHalf = visible.length >= 6 ? visible : [...visible, ...visible];
  const marqueeDuration = `${Math.max(16, mobileHalf.length * 1.9)}s`;

  const renderToolChip = (tool: ToolItem, key: string) => {
    const Icon = tool.icon;
    return (
      <span
        key={key}
        className="inline-flex shrink-0 items-center gap-2 rounded-lg border bg-card px-3 py-1.5 text-xs font-medium text-foreground/90 transition-colors hover:bg-muted/60"
      >
        <Icon className="size-3.5 text-muted-foreground" aria-hidden="true" focusable="false" />
        <span>{tool.name}</span>
      </span>
    );
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold tracking-tight">
          {lang === 'en' ? 'Tools We Use' : 'Tools yang Kami Gunakan'}
        </h2>

        <div className="inline-flex flex-wrap items-center gap-0.5 rounded-full border bg-muted/40 p-1">
          {filters.map((f) => {
            const isActive = selected === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setSelected(f.id)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-foreground text-background shadow-xs'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {f.label[lang]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile: seamless running marquee */}
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] sm:hidden">
        <div
          key={selected}
          className="animate-tools-marquee flex w-max hover:[animation-play-state:paused] active:[animation-play-state:paused]"
          style={{ '--marquee-duration': marqueeDuration } as React.CSSProperties}
        >
          <div className="flex shrink-0 items-center gap-2 pr-2">
            {mobileHalf.map((tool, i) => renderToolChip(tool, `a-${i}-${tool.name}`))}
          </div>
          <div className="flex shrink-0 items-center gap-2 pr-2" aria-hidden="true">
            {mobileHalf.map((tool, i) => renderToolChip(tool, `b-${i}-${tool.name}`))}
          </div>
        </div>
      </div>

      {/* Desktop: wrapped grid */}
      <div className="hidden flex-wrap gap-2 sm:flex">
        {visible.map((tool) => renderToolChip(tool, tool.name))}
      </div>
    </section>
  );
}

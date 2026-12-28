import { useState } from 'react';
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

const filters: { id: Category; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'dev', label: 'IT & Dev' },
  { id: 'design', label: 'Desain' },
  { id: 'infra', label: 'Cloud & Auto' },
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
  const visible = selected === 'all' ? tools : tools.filter((t) => t.category === selected);

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold tracking-tight">Tools yang Kami Gunakan</h2>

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
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {visible.map((tool) => {
          const Icon = tool.icon;
          return (
            <span
              key={tool.name}
              className="inline-flex items-center gap-2 rounded-lg border bg-card px-3 py-1.5 text-xs font-medium text-foreground/90 transition-colors hover:bg-muted/60"
            >
              <Icon className="size-3.5 text-muted-foreground" />
              <span>{tool.name}</span>
            </span>
          );
        })}
      </div>
    </section>
  );
}

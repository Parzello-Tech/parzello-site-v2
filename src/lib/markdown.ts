import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';

marked.setOptions({
  gfm: true,
  breaks: false,
});

export function stripFrontmatter(raw: string): string {
  const normalized = raw.replace(/\r\n/g, '\n');
  if (normalized.startsWith('---\n')) {
    const endIdx = normalized.indexOf('\n---\n', 4);
    if (endIdx !== -1) {
      return normalized.slice(endIdx + 5).trim();
    }
  }
  return normalized.trim();
}

export function loadMarkdownHtml(relativePathFromContentMd: string): string {
  const fullPath = path.join(process.cwd(), 'src', 'content-md', relativePathFromContentMd);
  if (!fs.existsSync(fullPath)) {
    return '';
  }
  const raw = fs.readFileSync(fullPath, 'utf-8');
  const body = stripFrontmatter(raw);
  const html = marked.parse(body, { async: false }) as string;
  return html.replace(/<img\b(?![^>]*\bloading=)/g, '<img loading="lazy" decoding="async"');
}

export function loadLocalizedMarkdownHtml(section: string, slug: string): { id: string; en: string } {
  const idHtml = loadMarkdownHtml(`${section}/${slug}.md`);
  const enHtml = loadMarkdownHtml(`${section}/en/${slug}.md`) || idHtml;
  return { id: idHtml, en: enHtml };
}

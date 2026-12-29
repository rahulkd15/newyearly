/**
 * Build step: writes one small HTML file per public page, each with its own <head>, so crawlers and
 * link previews see the right tags without running JavaScript. Also writes sitemap.xml.
 */
import fs from 'node:fs';
import path from 'node:path';
import type { Plugin, ResolvedConfig } from 'vite';
import { THEMES } from './src/data/themes';
import { APP_META, GREETING_META, LEGAL_META, OG_IMAGE, OG_IMAGE_ALT, SITE_NAME, SITE_URL, demoMeta, type PageMeta } from './src/seo/meta';

const SEO_BLOCK = /<!--seo:start[\s\S]*?<!--seo:end-->/;
const NOSCRIPT_BLOCK = /<!--noscript:start-->[\s\S]*?<!--noscript:end-->/;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function headTags({ title, description, path: route }: PageMeta): string {
  const meta = (key: 'name' | 'property', name: string, content: string) => `<meta ${key}="${name}" content="${esc(content)}" />`;
  return [
    `<title>${esc(title)}</title>`,
    meta('name', 'description', description),
    route ? `<link rel="canonical" href="${SITE_URL}${route}" />` : meta('name', 'robots', 'noindex, nofollow'),
    route ? meta('property', 'og:url', SITE_URL + route) : '',
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', SITE_NAME),
    meta('property', 'og:locale', 'en_IN'),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:image', OG_IMAGE),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', OG_IMAGE_ALT),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', title),
    meta('name', 'twitter:description', description),
    meta('name', 'twitter:image', OG_IMAGE),
  ]
    .filter(Boolean)
    .join('\n    ');
}

/** The ids in src/themes/index.ts - the themes with their own artwork (the same test as hasSkin()). */
function illustratedThemeIds(root: string): Set<string> {
  const source = fs.readFileSync(path.join(root, 'src/themes/index.ts'), 'utf8');
  const ids = new Set([...source.matchAll(/import\('\.\/([\w-]+)'\)/g)].map((m) => m[1]));
  if (!ids.size) throw new Error('seo-prerender: no themes found in src/themes/index.ts');
  return ids;
}

export function seoPrerender(): Plugin {
  let config: ResolvedConfig;
  return {
    name: 'newyearly-seo-prerender',
    apply: 'build',
    configResolved(resolved) {
      config = resolved;
    },
    writeBundle() {
      const outDir = path.resolve(config.root, config.build.outDir);
      const template = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
      if (!SEO_BLOCK.test(template)) throw new Error('seo-prerender: the <!--seo:start--> block is missing from index.html');

      const write = (file: string, meta: PageMeta) => {
        const html = template.replace(SEO_BLOCK, () => headTags(meta)).replace(NOSCRIPT_BLOCK, '');
        const target = path.join(outDir, file);
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.writeFileSync(target, html);
      };

      const illustrated = illustratedThemeIds(config.root);
      const pages: PageMeta[] = [...Object.values(LEGAL_META), ...THEMES.filter((t) => illustrated.has(t.id)).map(demoMeta)];
      for (const page of pages) write(`${page.path!.slice(1)}/index.html`, page);
      write('app.html', APP_META); // every other address (see vercel.json)
      write('w.html', GREETING_META); // published greetings

      const urls = ['/', ...pages.map((p) => p.path!)].map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`).join('\n');
      fs.writeFileSync(
        path.join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      );
    },
  };
}

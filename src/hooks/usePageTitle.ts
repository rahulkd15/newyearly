import { useEffect } from 'react';
import { SITE_NAME, SITE_URL } from '@/seo/meta';

interface Options {
  /** Add " · NEWYEARLY" after the title. */
  suffix?: boolean;
  description?: string;
  /** Canonical path of a public page. Without it the page is marked noindex. */
  path?: string;
}

/** Finds the tag in <head> (the built HTML already has most of them) or creates it. */
function upsert(selector: string, tag: 'meta' | 'link', attrs: Record<string, string>) {
  let el = document.head.querySelector(selector);
  if (!el) el = document.head.appendChild(document.createElement(tag));
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
}

function remove(selector: string) {
  document.head.querySelectorAll(selector).forEach((el) => el.remove());
}

/**
 * Sets the tab title and the page's SEO tags. Every route calls this, so each navigation
 * overwrites the previous page's values. Pages are noindex unless they pass a canonical `path`.
 */
export function usePageTitle(title: string, { suffix = true, description, path }: Options = {}) {
  useEffect(() => {
    const full = suffix ? `${title} · ${SITE_NAME}` : title;
    document.title = full;
    upsert('meta[property="og:title"]', 'meta', { property: 'og:title', content: full });
    upsert('meta[name="twitter:title"]', 'meta', { name: 'twitter:title', content: full });

    if (description) {
      upsert('meta[name="description"]', 'meta', { name: 'description', content: description });
      upsert('meta[property="og:description"]', 'meta', { property: 'og:description', content: description });
      upsert('meta[name="twitter:description"]', 'meta', { name: 'twitter:description', content: description });
    }

    if (path) {
      remove('meta[name="robots"]');
      upsert('link[rel="canonical"]', 'link', { rel: 'canonical', href: SITE_URL + path });
      upsert('meta[property="og:url"]', 'meta', { property: 'og:url', content: SITE_URL + path });
    } else {
      upsert('meta[name="robots"]', 'meta', { name: 'robots', content: 'noindex, nofollow' });
      remove('link[rel="canonical"], meta[property="og:url"]');
    }
  }, [title, suffix, description, path]);
}

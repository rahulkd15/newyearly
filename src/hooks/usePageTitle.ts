import { useEffect } from 'react';

export function usePageTitle(title: string, opts: { suffix?: boolean; noindex?: boolean } = {}) {
  const { suffix = true, noindex = false } = opts;
  useEffect(() => {
    const prev = document.title;
    document.title = suffix ? `${title} · NEWYEARLY` : title;
    let meta: HTMLMetaElement | null = null;
    if (noindex) {
      meta = document.createElement('meta');
      meta.name = 'robots';
      meta.content = 'noindex, nofollow';
      document.head.appendChild(meta);
    }
    return () => {
      document.title = prev;
      meta?.remove();
    };
  }, [title, suffix, noindex]);
}

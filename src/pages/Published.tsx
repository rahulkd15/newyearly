import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CloudOff, EyeOff } from 'lucide-react';
import GreetingSite from '@/components/greeting/GreetingSite';
import DeletedSite from '@/components/greeting/DeletedSite';
import { SetupNotice } from '@/components/routing/Guards';
import { Button, buttonClass } from '@/components/ui/primitives';
import { isFirebaseConfigured } from '@/lib/firebase';
import { getPublishedState } from '@/lib/projects';
import { usePageTitle } from '@/hooks/usePageTitle';
import { GREETING_META } from '@/seo/meta';
import type { PublishedSite } from '@/types';

type State = { status: 'loading' } | { status: 'ready'; site: PublishedSite } | { status: 'deleted'; themeId: string } | { status: 'unavailable' } | { status: 'error' };

export function Unavailable() {
  usePageTitle('This website is currently unavailable');
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-[#12102e] px-6 text-center text-white">
      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-white/5">
        <EyeOff size={26} className="text-[#f6d98a]" />
      </div>
      <h1 className="mt-6 font-display text-4xl font-semibold sm:text-5xl">This website is currently unavailable</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-indigo-100/70">
        The greeting you’re looking for has been taken down by its creator, or the link isn’t quite right. Please check with the person who sent it to you.
      </p>
      <Link to="/" className={buttonClass('secondary', 'md', 'mt-8')}>Visit NEWYEARLY</Link>
    </div>
  );
}

/** Public, login-free viewer for /w/:slug. */
export default function Published() {
  const { slug = '' } = useParams();
  const [state, setState] = useState<State>({ status: 'loading' });

  const load = useCallback(() => {
    setState({ status: 'loading' });
    getPublishedState(slug.toLowerCase())
      .then((r) => setState(r.kind === 'site' ? { status: 'ready', site: r.site } : r.kind === 'deleted' ? { status: 'deleted', themeId: r.themeId } : { status: 'unavailable' }))
      .catch(() => setState({ status: 'error' }));
  }, [slug]);

  useEffect(() => {
    if (isFirebaseConfigured) load();
  }, [load]);

  const title =
    state.status === 'ready'
      ? state.site.websiteTitle
      : state.status === 'deleted'
        ? 'This website was deleted'
        : state.status === 'unavailable'
          ? 'This website is currently unavailable · NEWYEARLY'
          : GREETING_META.title;
  // No canonical path: greetings are deliberately kept out of search engines.
  usePageTitle(title, { suffix: false, description: GREETING_META.description });

  if (!isFirebaseConfigured) return <SetupNotice compact />;
  if (state.status === 'loading')
    return (
      <div className="flex h-dvh items-center justify-center bg-[#12102e]">
        <span className="text-3xl text-[#f6d98a]" style={{ animation: 'drift 2s ease-in-out infinite' }}>✦</span>
      </div>
    );
  if (state.status === 'deleted') return <DeletedSite themeId={state.themeId} />;
  if (state.status === 'unavailable') return <Unavailable />;
  if (state.status === 'error')
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-[#12102e] px-6 text-center text-white">
        <CloudOff size={34} className="text-[#f6d98a]" />
        <h1 className="mt-5 font-display text-4xl font-semibold">We couldn’t load this greeting</h1>
        <p className="mt-2 max-w-sm text-sm text-indigo-100/70">It looks like there’s a network problem. Check your connection and try again.</p>
        <Button onClick={load} variant="secondary" className="mt-7">Try again</Button>
      </div>
    );

  return (
    <div className="fixed inset-0 h-dvh w-full">
      <GreetingSite site={state.site} showCreateCta />
    </div>
  );
}

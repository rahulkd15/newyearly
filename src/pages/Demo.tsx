import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, Wand2 } from 'lucide-react';
import GreetingSite from '@/components/greeting/GreetingSite';
import { buttonClass } from '@/components/ui/primitives';
import { THEMES } from '@/data/themes';
import { sampleSite } from '@/data/sample';
import { usePageTitle } from '@/hooks/usePageTitle';

/** Public theme demo with clearly-labelled sample content. The arrows step through all themes. */
export default function Demo() {
  const { themeId = '' } = useParams();
  const at = Math.max(0, THEMES.findIndex((t) => t.id === themeId));
  const theme = THEMES[at];
  const site = useMemo(() => sampleSite(theme.id), [theme.id]);
  usePageTitle(`${theme.name} template`);

  const step = (by: number) => {
    const next = THEMES[(at + by + THEMES.length) % THEMES.length];
    return (
      <Link to={`/demo/${next.id}`} replace className="shrink-0 rounded-lg p-2 text-zinc-500 transition hover:bg-zinc-100 hover:text-ink" aria-label={`${by < 0 ? 'Previous' : 'Next'} theme: ${next.name}`}>
        {by < 0 ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
      </Link>
    );
  };

  return (
    <div className="flex h-dvh flex-col">
      <header className="z-10 flex shrink-0 items-center gap-1 border-b border-line bg-white px-2 py-2 sm:px-4">
        <Link to="/" className={buttonClass('ghost', 'sm', 'max-sm:px-2')} aria-label="Back to the home page">
          <ArrowLeft size={16} /> <span className="hidden sm:inline">Back</span>
        </Link>
        <div className="flex min-w-0 flex-1 items-center justify-center">
          {step(-1)}
          <p className="min-w-0 text-center sm:w-52">
            <span className="block truncate text-sm font-bold text-ink">{theme.name}</span>
            <span className="block truncate text-[11px] text-zinc-500">Demo with sample text</span>
          </p>
          {step(1)}
        </div>
        <Link to={`/create?theme=${theme.id}`} className={buttonClass('primary', 'sm')}>
          <Wand2 size={15} className="max-sm:hidden" /> Use theme
        </Link>
      </header>
      <div className="relative min-h-0 flex-1">
        <GreetingSite key={theme.id} site={site} />
      </div>
    </div>
  );
}

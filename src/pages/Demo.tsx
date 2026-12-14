import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Wand2 } from 'lucide-react';
import GreetingSite from '@/components/greeting/GreetingSite';
import { buttonClass } from '@/components/ui/primitives';
import { getTheme, THEMES } from '@/data/themes';
import { sampleSite } from '@/data/sample';
import { usePageTitle } from '@/hooks/usePageTitle';

/** Public theme demo with clearly-labelled sample content. */
export default function Demo() {
  const { themeId = '' } = useParams();
  const theme = THEMES.find((t) => t.id === themeId) ?? getTheme('');
  usePageTitle(`${theme.name} template`);
  return (
    <div className="fixed inset-0 h-dvh">
      <GreetingSite site={sampleSite(theme.id)} />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-start justify-between gap-2 p-3">
        <Link to="/" className={buttonClass('secondary', 'sm', 'pointer-events-auto')}>
          <ArrowLeft size={15} /> Back
        </Link>
        <div className="pointer-events-auto flex flex-col items-end gap-1.5">
          <Link to={`/create?theme=${theme.id}`} className={buttonClass('primary', 'sm')}>
            <Wand2 size={15} /> Use this theme
          </Link>
          <span className="rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">Template demo · sample content</span>
        </div>
      </div>
    </div>
  );
}

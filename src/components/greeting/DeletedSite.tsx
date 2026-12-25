import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { createPage, defaultDesignSettings, emptyContent } from '@/data/defaults';
import { resolveTheme } from '@/data/themes';
import { hasSkin } from '@/themes';
import type { SiteData } from '@/types';
import GreetingSite from './GreetingSite';

const FLOATS = [
  { l: 8, t: 14, s: 3.2, d: 0 },
  { l: 84, t: 22, s: 2.4, d: 1.4 },
  { l: 14, t: 72, s: 2.8, d: 2.2 },
  { l: 80, t: 68, s: 4, d: 0.8 },
  { l: 48, t: 6, s: 1.8, d: 3 },
];

/**
 * Shown when someone opens the link of a website that its owner deleted.
 * It is drawn with the deleted website's own theme (colours, fonts, frame, card style), so it still
 * feels like that greeting. None of the greeting's content is kept; only the theme id is remembered.
 */
export default function DeletedSite({ themeId }: { themeId: string }) {
  return hasSkin(themeId) ? <DeletedPage themeId={themeId} /> : <DeletedClassic themeId={themeId} />;
}

const NOTICE = 'The person who made this greeting has deleted it, so it isn’t available anymore. If someone sent you this link, you can check with them.';

/** Themes with their own layout show the notice as one of their normal pages (in their window, letter, ticket…). */
function DeletedPage({ themeId }: { themeId: string }) {
  const navigate = useNavigate();
  const site = useMemo<SiteData>(
    () => ({
      websiteTitle: 'Website deleted',
      recipientName: '',
      senderName: '',
      themeId,
      pages: [{ ...createPage('custom'), content: { ...emptyContent(), subheading: 'Website deleted', heading: 'This website was deleted', body: NOTICE, buttonText: 'Visit NEWYEARLY' } }],
      designSettings: defaultDesignSettings(themeId),
    }),
    [themeId],
  );
  return (
    <div className="fixed inset-0 h-dvh w-full">
      <GreetingSite site={site} onButton={() => navigate('/')} />
    </div>
  );
}

function DeletedClassic({ themeId }: { themeId: string }) {
  const { theme, vars } = useMemo(() => resolveTheme(themeId, defaultDesignSettings(themeId)), [themeId]);
  return (
    <div className="fixed inset-0 h-dvh w-full">
      <div className="gs-root" style={vars} data-theme={theme.id} data-card={theme.card}>
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
          {FLOATS.map((f, i) => (
            <span key={i} className="gs-float" style={{ left: `${f.l}%`, top: `${f.t}%`, fontSize: `${f.s}rem`, animationDelay: `${f.d}s`, animationDuration: `${8 + i}s` }}>
              {theme.glyph}
            </span>
          ))}
        </div>
        <div className="absolute inset-0 z-[2] overflow-y-auto overscroll-contain">
          <div className="mx-auto flex min-h-full w-full max-w-xl flex-col items-center justify-center px-6 py-16 text-center">
            <p className="gs-eyebrow gs-rise">Website deleted</p>
            <h1 className="gs-h1 gs-rise" style={{ animationDelay: '110ms' }}>
              This website was deleted
            </h1>
            <div className="gs-orn gs-rise" style={{ animationDelay: '220ms' }} aria-hidden>
              <span>{theme.glyph}</span>
            </div>
            <div className="gs-card mt-2 w-full gs-rise" style={{ animationDelay: '330ms' }}>
              <p className="gs-body">
                {NOTICE}
              </p>
            </div>
            <Link to="/" className="gs-btn gs-rise" style={{ animationDelay: '450ms' }}>
              Visit NEWYEARLY <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

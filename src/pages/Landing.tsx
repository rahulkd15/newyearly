import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Brush, Layers, Lock, PartyPopper, Palette, QrCode, Smartphone, Sparkles, Wand2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Logo, buttonClass } from '@/components/ui/primitives';
import PhoneFrame from '@/components/ui/PhoneFrame';
import MeetTheCreator from '@/components/ui/MeetTheCreator';
import { Accordion, EASE, Reveal } from '@/components/ui/motion';
import GreetingSite from '@/components/greeting/GreetingSite';
import ThemeThumb from '@/components/greeting/ThemeThumb';
import { THEMES, getTheme, type ThemeKind } from '@/data/themes';
import { preloadSkin } from '@/themes';
import { ThemeFilter } from '@/components/templates/ThemeGallery';
import { sampleSite } from '@/data/sample';
import { usePageTitle } from '@/hooks/usePageTitle';
import { HOME_META } from '@/seo/meta';
import { cn } from '@/utils/cn';

/** The phone in the hero cycles through these: one strong theme of every kind. */
const HERO_THEMES = ['paper-sunrise', 'mochi-pals', 'truck-art', 'movie-night', 'penguin-party', 'comic-book', 'toy-train', 'bento-box', 'rangoli', 'strawberry-milk'];
const HERO_SECONDS = 8;
/** "Top picks" in the templates section. */
const PICKS = ['toy-train', 'strawberry-milk', 'boarding-pass', 'little-ocean', 'cherry-blossom', 'comic-book', 'chai-time', 'soft-clay', 'block-print', 'vinyl-record', 'dino-buddies', 'swiss-grid'];

const FAQ = [
  { q: 'What is NEWYEARLY?', a: 'NEWYEARLY (you may also see it typed as New Yearly) is a website maker for New Year 2027 greetings. You build a small multi-page website for someone and send it to them as a link or QR code.' },
  { q: 'How do I make a personalised New Year greeting website?', a: 'Sign in with Google, choose one of the themes, then add the recipient’s name, your message, wishes and photos in the live editor. Publish it to get a link and a QR code.' },
  { q: 'Can I send New Year wishes on WhatsApp with it?', a: 'Yes. Copy your greeting’s link and paste it into any WhatsApp chat, or send it by SMS, email or social media. It opens in the recipient’s browser.' },
  { q: 'Do my friends and family need to sign in to see the greeting?', a: 'No. Anyone with your link or QR code opens the greeting instantly on any phone or computer - no account, no login, no sign-up. Only you sign in, to build and manage your websites.' },
  { q: 'Do I need any design or coding skills?', a: 'None. You pick a theme, type your own words, add photos if you like, and watch a live preview update as you go.' },
  { q: 'Can I create more than one website?', a: 'Yes. Create a separate website for each person - every one gets its own unique link, QR code and theme.' },
  { q: 'Can I change my mind after publishing?', a: 'Absolutely. Edit and re-publish any time (the link stays the same), or unpublish to switch the greeting off immediately.' },
  { q: 'Is my greeting private?', a: 'Drafts are visible only to you. A published greeting can be opened only by people who have its long, unguessable link - it is not listed anywhere, and search engines are asked not to index it.' },
];

const FEATURES = [
  { icon: Layers, title: 'A real multi-page experience', text: 'Welcome, message, memories, wishes and a final surprise - with Next/Previous, progress and smooth transitions. Add, rename, reorder or remove pages.' },
  { icon: Palette, title: 'One hundred themes', text: 'Not colour swaps: a painted truck, a hill train, a cinema, mochi friends - each with its own layout, artwork and motion.' },
  { icon: Brush, title: 'Visual, no-code editor', text: 'Click any text in the live preview to change it. Backgrounds, colours, sizes and photos included.' },
  { icon: PartyPopper, title: 'Animations', text: 'Fireworks, confetti, floating stars and typing text - all optional.' },
  { icon: QrCode, title: 'Link + QR code', text: 'Share a unique URL or download a ready-to-print QR code. Visitors need no login at all.' },
  { icon: Lock, title: 'Private by design', text: 'Drafts stay yours. Only published greetings are readable, and only by exact link. Unpublish to shut it off instantly.' },
];

export default function Landing() {
  usePageTitle(HOME_META.title, { suffix: false, description: HOME_META.description, path: HOME_META.path });
  const { user, loading } = useAuth();
  const signedIn = !!user;
  const [heroTheme, setHeroTheme] = useState(HERO_THEMES[0]);
  const [heroAuto, setHeroAuto] = useState(true); // until the visitor picks a theme or touches the phone
  const heroPhone = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [kind, setKind] = useState<'picks' | 'all' | ThemeKind>('picks');
  const shown = kind === 'picks' ? PICKS.map(getTheme) : THEMES.filter((t) => kind === 'all' || t.kind === kind);
  const [menu, setMenu] = useState(false);
  const heroSite = useMemo(() => sampleSite(heroTheme, { pages: 5 }), [heroTheme]);
  // Signed-in visitors go straight to their dashboard. While we are still finding out, the dashboard link is the safe one:
  // it waits for the answer and only then asks to sign in. "Not known yet" must never count as "logged out".
  const ctaTo = signedIn || loading ? '/dashboard' : '/login';
  useEffect(() => {
    if (!heroAuto || reduceMotion) return;
    const next = HERO_THEMES[(HERO_THEMES.indexOf(heroTheme) + 1) % HERO_THEMES.length];
    preloadSkin(next);
    const timer = window.setInterval(() => {
      const box = heroPhone.current?.getBoundingClientRect();
      if (!document.hidden && box && box.bottom > 80 && box.top < window.innerHeight - 80) setHeroTheme(next);
    }, HERO_SECONDS * 1000);
    return () => window.clearInterval(timer);
  }, [heroTheme, heroAuto, reduceMotion]);
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menu]);

  const links = [
    { href: '#features', label: 'Features' },
    { href: '#templates', label: 'Templates' },
    { href: '#how', label: 'How it works' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <div className="bg-paper text-ink">
      {/* ------------------------------------------------------------ navbar */}
      <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/95 [transform:translateZ(0)]">
        <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between px-5">
          <Link to="/" aria-label="NEWYEARLY home"><Logo /></Link>
          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {links.slice(0, 3).map((l) => (
              <a key={l.href} href={l.href} className="text-sm font-semibold text-zinc-600 transition hover:text-ink">{l.label}</a>
            ))}
          </nav>
          <div className="hidden items-center gap-2 md:flex">
            {signedIn ? (
              <Link to="/dashboard" className={buttonClass('primary', 'sm')}>Open dashboard</Link>
            ) : (
              <>
                <Link to={ctaTo} className={buttonClass('ghost', 'sm')}>Login</Link>
                <Link to={ctaTo} className={buttonClass('dark', 'sm')}>Get Started</Link>
              </>
            )}
          </div>
          <button className="rounded-xl p-2.5 transition duration-200 active:scale-90 md:hidden" onClick={() => setMenu((m) => !m)} aria-label="Toggle menu" aria-expanded={menu}>
            <span className="relative block h-[18px] w-6">
              <span className={cn('absolute left-0 block h-0.5 w-6 rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]', menu ? 'top-2 rotate-45' : 'top-0')} />
              <span className={cn('absolute top-2 left-0 block h-0.5 rounded-full bg-current transition-all duration-200', menu ? 'w-0 opacity-0' : 'w-6 opacity-100')} />
              <span className={cn('absolute left-0 block h-0.5 w-6 rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]', menu ? 'top-2 -rotate-45' : 'top-4')} />
            </span>
          </button>
        </div>
        <div
          aria-hidden={!menu}
          className={cn(
            'absolute inset-x-0 top-full origin-top rounded-b-3xl border-b border-line bg-paper px-5 shadow-[0_28px_50px_-24px_rgba(28,26,36,0.4)] transition-[opacity,transform,visibility] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:hidden',
            menu ? 'visible translate-y-0 scale-100 opacity-100' : 'invisible -translate-y-3 scale-[0.98] opacity-0',
          )}
        >
          <div className="pb-6">
            {links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenu(false)}
                style={{ transitionDelay: menu ? `${90 + i * 55}ms` : '0ms' }}
                className={cn(
                  'block border-b border-line/60 py-3.5 text-[15px] font-semibold text-zinc-700 transition-[opacity,transform,background-color] duration-300 ease-out active:bg-zinc-100',
                  menu ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0',
                )}
              >
                {l.label}
              </a>
            ))}
            <div
              style={{ transitionDelay: menu ? `${90 + links.length * 55}ms` : '0ms' }}
              className={cn('mt-5 flex gap-2 transition-[opacity,transform] duration-300 ease-out', menu ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0')}
            >
              {signedIn ? (
                <Link to="/dashboard" className={buttonClass('primary', 'md', 'flex-1')}>Open dashboard</Link>
              ) : (
                <>
                  <Link to={ctaTo} className={buttonClass('secondary', 'md', 'flex-1')}>Login</Link>
                  <Link to={ctaTo} className={buttonClass('dark', 'md', 'flex-1')}>Get Started</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </header>
      <div
        aria-hidden
        onClick={() => setMenu(false)}
        className={cn('fixed inset-x-0 top-[68px] bottom-0 z-30 bg-ink/30 transition-opacity duration-300 ease-out motion-reduce:transition-none md:hidden', menu ? 'opacity-100' : 'pointer-events-none opacity-0')}
      />

      {/* -------------------------------------------------------------- hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 -right-40 h-[560px] w-[560px] rounded-full bg-[radial-gradient(closest-side,rgba(199,210,254,0.55),transparent)]" />
        <div className="pointer-events-none absolute top-60 -left-40 h-[420px] w-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(253,230,138,0.55),transparent)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pt-14 pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:pt-20 lg:pb-28">
          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
            {/* One h1 holds the brand line and the headline, so search engines read the name together with the purpose */}
            <h1 className="text-[2.7rem] leading-[1.03] font-extrabold tracking-tight sm:text-6xl lg:text-[4.4rem]">
              <span className="flex w-fit items-center gap-2 rounded-full border border-indigo-100 bg-white px-3.5 py-1.5 text-xs font-bold tracking-wide text-indigo-700 shadow-sm">
                <Sparkles size={14} className="shrink-0" /> NEWYEARLY · NEW YEAR 2027 GREETINGS
              </span>{' '}
              <span className="mt-6 block">
                Make New Year Wishes More <em className="font-display font-semibold text-indigo-600 italic">Personal.</em>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-600">
              NEWYEARLY is a no-code New Year greeting website maker. Pick a theme, write from the heart, add your photos, then share a link or QR code - your recipient opens it with one tap, no sign-in required.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link to={ctaTo} className={buttonClass('primary', 'lg')}>
                Create Your Website <ArrowRight size={18} />
              </Link>
              <a href="#templates" className={buttonClass('secondary', 'lg')}>Browse templates</a>
            </div>
            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-zinc-500">
              <li className="flex items-center gap-2"><Smartphone size={16} className="text-indigo-500" /> Mobile-first</li>
              <li className="flex items-center gap-2"><Wand2 size={16} className="text-indigo-500" /> No code needed</li>
              <li className="flex items-center gap-2"><Lock size={16} className="text-indigo-500" /> No login for recipients</li>
            </ul>
          </motion.div>

          <motion.div className="flex flex-col items-center" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.12, ease: EASE }}>
            <div ref={heroPhone} onPointerDown={() => setHeroAuto(false)} onFocus={() => setHeroAuto(false)}>
              <PhoneFrame className="h-[620px] w-[300px] sm:h-[660px] sm:w-[318px]">
                <motion.div key={heroTheme} className="h-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
                  {/* chainScroll: scrolling inside the phone works, and at its end the page behind keeps scrolling */}
                  <GreetingSite site={heroSite} chainScroll embedded />
                </motion.div>
              </PhoneFrame>
            </div>
            <div className="mt-6 flex max-w-md flex-wrap justify-center gap-2" role="group" aria-label="Try a theme">
              {HERO_THEMES.map((id) => (
                <button
                  key={id}
                  onClick={() => {
                    setHeroAuto(false);
                    setHeroTheme(id);
                  }}
                  aria-pressed={id === heroTheme}
                  className={cn('rounded-full border px-3.5 py-1.5 text-xs font-bold transition duration-200 active:scale-95', id === heroTheme ? 'border-ink bg-ink text-white' : 'border-line bg-white text-zinc-600 hover:border-zinc-400')}
                >
                  {getTheme(id).name}
                </button>
              ))}
            </div>
            <p className="mt-3 text-xs text-zinc-400">Live demo - tap Next to explore the pages.</p>
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------------ how it works */}
      <section id="how" className="border-y border-line bg-white py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <p className="text-sm font-bold tracking-widest text-indigo-600 uppercase">How it works</p>
            <h2 className="mt-3 max-w-2xl font-display text-5xl leading-[1.05] font-semibold sm:text-6xl">Make a New Year greeting website in minutes</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              { n: '01', t: 'Choose a template', d: 'Browse a hundred themes - cute, desi, illustrated, minimal, retro - and preview each with your recipient’s name.' },
              { n: '02', t: 'Personalize your message', d: 'Edit every heading, message and wish in a live visual editor. Add photos and animations.' },
              { n: '03', t: 'Share your website', d: 'Publish to get a unique link and a downloadable QR code. Send it anywhere - it just opens.' },
            ].map((s, i) => (
              <Reveal key={s.n} delay={i * 0.09} className="h-full">
                <div className="relative h-full rounded-3xl border border-line bg-paper p-7 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-26px_rgba(28,26,36,0.3)]">
                  <span className="font-display text-6xl font-semibold text-indigo-200">{s.n}</span>
                  <h3 className="mt-3 text-xl font-bold">{s.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- templates */}
      <section id="templates" className="py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold tracking-widest text-indigo-600 uppercase">Featured templates</p>
              <h2 className="mt-3 font-display text-5xl leading-[1.05] font-semibold sm:text-6xl">A hundred New Year themes. Pick yours.</h2>
            </div>
            <Link to={ctaTo} className={buttonClass('secondary')}>Start with any theme <ArrowRight size={16} /></Link>
          </Reveal>
          <div className="mt-9">
            <ThemeFilter value={kind} onChange={setKind} first={[{ id: 'picks', label: 'Top picks', count: PICKS.length }, { id: 'all', label: 'All', count: THEMES.length }]} />
          </div>
          <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
            {shown.map((t, i) => (
              <Reveal key={t.id} delay={(i % 3) * 0.06}>
                <Link to={`/demo/${t.id}`} className="group block h-full overflow-hidden rounded-2xl border border-line bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(28,26,36,0.35)] active:scale-[0.99] sm:rounded-3xl">
                  <ThemeThumb themeId={t.id} className="transition duration-500 group-hover:scale-[1.03]" />
                  <div className="flex items-center justify-between gap-3 px-3 py-2.5 sm:p-5">
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-bold sm:text-base">{t.name}</h3>
                      <p className="hidden text-sm text-zinc-500 sm:block">{t.tagline}</p>
                    </div>
                    <span className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-indigo-600 sm:flex">Preview <ArrowRight size={15} className="transition group-hover:translate-x-1" /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          {kind === 'picks' && (
            <div className="mt-9 text-center">
              <button type="button" onClick={() => setKind('all')} className={buttonClass('dark', 'lg')}>Show all {THEMES.length} themes</button>
            </div>
          )}
        </div>
      </section>

      {/* ----------------------------------------------------------- features */}
      <section id="features" className="bg-[#16123f] py-20 text-white">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <p className="text-sm font-bold tracking-widest text-[#f6d98a] uppercase">Platform features</p>
            <h2 className="mt-3 max-w-2xl font-display text-5xl leading-[1.05] font-semibold sm:text-6xl">Everything a heartfelt greeting needs. Nothing it doesn’t.</h2>
          </Reveal>
          <Reveal delay={0.1} y={26} className="mt-12">
          <div className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.title} className="bg-[#16123f] p-7 transition-colors duration-300 hover:bg-[#1c1750]">
                <f.icon size={22} className="text-[#f6d98a]" />
                <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-indigo-100/75">{f.text}</p>
              </div>
            ))}
          </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- FAQ */}
      <section id="faq" className="py-20">
        <div className="mx-auto max-w-3xl px-5">
          <Reveal>
            <p className="text-sm font-bold tracking-widest text-indigo-600 uppercase">FAQ</p>
            <h2 className="mt-3 font-display text-5xl font-semibold sm:text-6xl">Questions, answered</h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-10">
            <Accordion items={FAQ} />
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------ meet the creator */}
      <MeetTheCreator variant="section" />

      {/* ---------------------------------------------------------------- CTA */}
      <section className="px-5 pb-20">
        <Reveal>
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-indigo-600 px-7 py-14 text-center text-white sm:py-20">
          <h2 className="mx-auto max-w-2xl font-display text-5xl leading-[1.05] font-semibold sm:text-6xl">Someone is waiting for your message.</h2>
          <p className="mx-auto mt-4 max-w-lg text-indigo-100">Start building their New Year 2027 surprise today.</p>
          <Link to={ctaTo} className={buttonClass('secondary', 'lg', 'mt-8 !border-transparent')}>Create Your Website <ArrowRight size={18} /></Link>
        </div>
        </Reveal>
      </section>

      {/* ------------------------------------------------------------- footer */}
      <footer className="border-t border-line bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 py-8 text-sm text-zinc-500 sm:flex-row">
          <Logo />
          <nav className="flex gap-6 font-medium" aria-label="Footer">
            <Link to="/privacy" className="hover:text-ink">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-ink">Terms</Link>
            <Link to="/contact" className="hover:text-ink">Contact</Link>
          </nav>
          <p>© {new Date().getFullYear()} NEWYEARLY</p>
        </div>
      </footer>
    </div>
  );
}

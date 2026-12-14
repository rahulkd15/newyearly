import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { Logo } from '@/components/ui/primitives';
import { usePageTitle } from '@/hooks/usePageTitle';

export const SUPPORT_EMAIL = (import.meta.env.VITE_SUPPORT_EMAIL as string | undefined) || 'support@newyearly.app';

type Kind = 'privacy' | 'terms' | 'contact';

const CONTENT: Record<Kind, { title: string; updated?: string; sections: { h: string; p: string }[] }> = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last updated: January 2026',
    sections: [
      { h: 'What we collect', p: 'When you sign in with Google we receive your name, email address and profile photo. We store a profile (display name, email, photo URL, created and last-login dates) and the greeting websites you create — including the text and images you add.' },
      { h: 'What visitors see', p: 'Published greeting websites show only the content you chose to publish (names you typed, messages, photos). They never include your Google email, profile or account details, and visitors do not need an account.' },
      { h: 'How we use data', p: 'We use your data only to run the service: sign you in, save your projects, and serve your published websites to people you share the link with. We do not sell personal data and we do not run third-party advertising.' },
      { h: 'Access & security', p: 'Drafts are private to your account. Published pages are reachable only by their unique link. Access is enforced by Firebase security rules, not just the interface.' },
      { h: 'Your control', p: 'You can unpublish any website at any time, which disables public access immediately, delete individual projects, or delete your whole account from Account Settings. Account deletion removes your profile, projects, published pages and uploaded images.' },
      { h: 'Music & cookies', p: 'Greeting music is generated in your browser and never autoplays. We use only the cookies and local storage required by Firebase Authentication to keep you signed in.' },
    ],
  },
  terms: {
    title: 'Terms of Service',
    updated: 'Last updated: January 2026',
    sections: [
      { h: 'Using NEWYEARLY', p: 'NEWYEARLY lets you create personal greeting websites. You must sign in with a Google account to create content. You are responsible for activity under your account.' },
      { h: 'Your content', p: 'You own what you write and upload. You confirm that you have the right to share it — including any photos of other people — and that it is not unlawful, hateful, harassing, or misleading.' },
      { h: 'Public links', p: 'When you publish a website, anyone who has its link or QR code can view it without signing in. Share links only with people you want to see the greeting.' },
      { h: 'Acceptable use', p: 'Do not use NEWYEARLY to send spam, phishing, malware or abusive content. We may remove content or suspend accounts that violate these terms.' },
      { h: 'Availability', p: 'We work hard to keep the service running but provide it “as is” without guarantees. Please keep a copy of anything that is important to you.' },
    ],
  },
  contact: {
    title: 'Contact us',
    sections: [{ h: 'We’d love to hear from you', p: 'Questions, bug reports, feature ideas, or a request about your data? Send us a message and we’ll get back to you as soon as we can.' }],
  },
};

export default function Legal({ kind }: { kind: Kind }) {
  const c = CONTENT[kind];
  usePageTitle(c.title);
  return (
    <div className="min-h-screen bg-paper">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-5">
          <Link to="/"><Logo /></Link>
          <Link to="/" className="text-sm font-semibold text-zinc-500 hover:text-ink">← Home</Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-5 py-14">
        <h1 className="font-display text-6xl font-semibold text-ink">{c.title}</h1>
        {c.updated && <p className="mt-2 text-sm text-zinc-500">{c.updated}</p>}
        <div className="mt-10 space-y-8">
          {c.sections.map((s) => (
            <section key={s.h}>
              <h2 className="text-lg font-bold text-ink">{s.h}</h2>
              <p className="mt-2 leading-relaxed text-zinc-600">{s.p}</p>
            </section>
          ))}
        </div>
        {kind === 'contact' && (
          <a href={`mailto:${SUPPORT_EMAIL}`} className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-line bg-white px-5 py-4 font-semibold text-indigo-700 shadow-sm hover:border-indigo-200">
            <Mail size={20} /> {SUPPORT_EMAIL}
          </a>
        )}
        <nav className="mt-14 flex gap-6 border-t border-line pt-6 text-sm font-medium text-zinc-500">
          <Link to="/privacy" className="hover:text-ink">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-ink">Terms</Link>
          <Link to="/contact" className="hover:text-ink">Contact</Link>
        </nav>
      </main>
    </div>
  );
}

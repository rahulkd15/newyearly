import { Link } from 'react-router-dom';
import { buttonClass, LogoMark } from '@/components/ui/primitives';
import { usePageTitle } from '@/hooks/usePageTitle';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-paper px-6 text-center">
      <LogoMark size={44} />
      <p className="mt-8 font-display text-8xl font-semibold text-indigo-200">404</p>
      <h1 className="mt-2 text-2xl font-extrabold text-ink">This page doesn’t exist</h1>
      <p className="mt-2 max-w-sm text-sm text-zinc-500">The link may be broken or the page may have moved.</p>
      <Link to="/" className={buttonClass('primary', 'md', 'mt-7')}>Back to home</Link>
    </div>
  );
}

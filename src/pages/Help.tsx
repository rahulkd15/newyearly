
import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { usePageTitle } from '@/hooks/usePageTitle';
import { buttonClass } from '@/components/ui/primitives';
import { cn } from '@/utils/cn';

const SUPPORT_WHATSAPP = '917004420612';

const ITEMS = [
  { q: 'How do I share my website?', a: 'Open the editor and press Publish. You’ll land on the Share page with your unique link, a QR code you can download as a PNG, a Copy Link button and (on phones) a native Share button.' },
  { q: 'Does my recipient need an account?', a: 'No. Anyone with the link or QR code can open your greeting immediately - no sign-in, no sign-up.' },
  { q: 'How do I change something after publishing?', a: 'Open the project, edit it, and press “Publish changes”. The link and QR code stay the same.' },
  { q: 'How do I take my website offline?', a: 'In My Projects, open the ⋯ menu on the card and choose Unpublish. The link stops working immediately and your project stays safe in your account.' },
  { q: 'What do the {{recipient}} and {{sender}} tags mean?', a: 'They’re placeholders that automatically become the names saved in your project, so changing a name updates every page. You can insert them with the quick buttons under each text field.' },
  { q: 'Why can’t I upload a photo?', a: 'Tap Upload, choose a photo and wait for the “Uploaded” message. Make sure you are signed in and online, and try a JPG, PNG or WebP photo (up to 12 MB). If it still fails, wait a moment and try again.' },
  { q: 'Will music play automatically?', a: 'No. Visitors always have to press Play first - browsers also require it.' },
];

export default function Help() {
  usePageTitle('Help & Support');
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
      <div className="divide-y divide-line rounded-3xl border border-line bg-white">
        {ITEMS.map((f, i) => (
          <div key={f.q}>
            <button
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              onClick={() => setOpen(open === i ? null : i)}
              aria-expanded={open === i}
            >
              <span className="font-semibold text-ink">{f.q}</span>
              <ChevronDown
                size={18}
                className={cn('shrink-0 text-zinc-400 transition', open === i && 'rotate-180')}
              />
            </button>

            {open === i && (
              <p className="px-6 pb-5 text-sm leading-relaxed text-zinc-600">
                {f.a}
              </p>
            )}
          </div>
        ))}
      </div>

      <aside className="h-fit rounded-3xl border border-line bg-white p-6">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-green-50 text-green-600">
          <MessageCircle size={20} />
        </div>

        <h2 className="mt-4 text-lg font-bold">Still need help?</h2>

        <p className="mt-1 text-sm text-zinc-500">
          Contact us directly on WhatsApp. We’ll be happy to help.
        </p>

        <a
          href={`https://wa.me/${SUPPORT_WHATSAPP}?text=${encodeURIComponent('Hello, I need help with NEWYEARLY.')}`}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass('primary', 'md', 'mt-5 w-full')}
        >
          Chat on WhatsApp
        </a>

        <p className="mt-3 text-center text-xs text-zinc-400">
          WhatsApp Support
        </p>
      </aside>
    </div>
  );
}

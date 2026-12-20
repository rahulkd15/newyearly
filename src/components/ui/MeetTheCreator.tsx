const INTRO = [
  "I'm a developer who enjoys building websites, web apps, applications and exploring new ideas through technology.",
  'NEWYEARLY is one of my projects, created to make personalized greetings simple and creative for everyone.',
  'Have a question or suggestion? Feel free to reach out!',
];

/**
 * Short, text-only introduction of the creator.
 * - "section": the home page, below the FAQ (same width as the FAQ, with a thin divider above it)
 * - "card": the Help & Support page, under the WhatsApp card (same look as that card)
 */
export default function MeetTheCreator({ variant }: { variant: 'section' | 'card' }) {
  if (variant === 'card') {
    return (
      <section aria-labelledby="creator-heading" className="rounded-3xl border border-line bg-white p-6">
        <h2 id="creator-heading" className="text-lg font-bold">Meet the Creator</h2>
        <p className="mt-3 font-bold text-ink">Rahul KD</p>
        <div className="mt-1.5 space-y-2 text-sm leading-relaxed text-zinc-500">
          {INTRO.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section id="creator" aria-labelledby="creator-heading" className="pb-16">
      <div className="mx-auto max-w-3xl px-5">
        <div className="border-t border-line pt-12">
          <h2 id="creator-heading" className="font-display text-3xl font-semibold sm:text-4xl">Meet the Creator</h2>
          <p className="mt-4 text-lg font-bold text-ink">Rahul KD</p>
          <div className="mt-2 space-y-3 text-[15px] leading-relaxed text-zinc-600">
            {INTRO.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

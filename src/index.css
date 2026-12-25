@import "tailwindcss";

@theme {
  --font-sans: "Plus Jakarta Sans", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-display: "Cormorant Garamond", Georgia, serif;
  --color-paper: #faf8f4;
  --color-ink: #1c1a24;
  --color-line: #ebe6dc;
  --color-soft: #f3efe7;
  --animate-toast-in: toast-in 0.28s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  --animate-shimmer: shimmer 1.6s ease-in-out infinite;
}

@keyframes toast-in {
  from { opacity: 0; transform: translateY(10px) scale(0.97); }
  to { opacity: 1; transform: none; }
}
@keyframes shimmer {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.55; }
}
@keyframes drift {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50% { transform: translate3d(0, -14px, 0); }
}

html, body, #root { min-height: 100%; }
html {
  scroll-behavior: smooth; /* menu / "#features" style links glide instead of jumping */
  -webkit-tap-highlight-color: transparent;
}
section[id] { scroll-margin-top: 84px; } /* keeps headings clear of the sticky header */
a, button, [role="button"], input, select, textarea, summary { touch-action: manipulation; } /* no tap delay */
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
}
body {
  margin: 0;
  font-family: var(--font-sans);
  background: var(--color-paper);
  color: var(--color-ink);
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
button { font-family: inherit; }
::selection { background: #c7d2fe; }
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { scrollbar-width: none; }

/* ------------------------------------------------------------------ */
/* Greeting website renderer (used by published sites + previews)      */
/* ------------------------------------------------------------------ */
.gs-root {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  container-type: inline-size;
  font-family: var(--gs-font-b);
  color: var(--gs-text);
  background: var(--gs-bg-css);
  -webkit-tap-highlight-color: transparent;
  isolation: isolate;
}
.gs-root *, .gs-root *::before, .gs-root *::after { box-sizing: border-box; }

.gs-eyebrow {
  font-family: var(--gs-font-b);
  font-size: calc(0.7rem * var(--s, 1));
  letter-spacing: 0.28em;
  text-transform: uppercase;
  font-weight: 500;
  color: var(--gs-accent);
  margin-bottom: 1.1rem;
  overflow-wrap: anywhere;
}
.gs-h1 {
  font-family: var(--gs-font-h);
  font-weight: var(--gs-h-weight);
  text-transform: var(--gs-h-transform);
  letter-spacing: var(--gs-h-spacing);
  font-style: var(--gs-h-style);
  line-height: 1.08;
  color: var(--gs-text);
  font-size: calc(clamp(1.9rem, 9vw, 3.2rem) * var(--s, 1));
  font-size: calc(clamp(1.9rem, 10.5cqw, 4.4rem) * var(--s, 1));
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.gs-h1--xl {
  font-size: calc(clamp(2.3rem, 12vw, 4rem) * var(--s, 1));
  font-size: calc(clamp(2.3rem, 13.5cqw, 6rem) * var(--s, 1));
}
.gs-script {
  font-family: var(--gs-font-s);
  color: var(--gs-primary);
  line-height: 1.15;
  font-size: calc(clamp(2.4rem, 12vw, 3.8rem) * var(--s, 1));
  font-size: calc(clamp(2.4rem, 15cqw, 5.6rem) * var(--s, 1));
  overflow-wrap: anywhere;
}
.gs-sign {
  font-family: var(--gs-font-s);
  color: var(--gs-primary);
  line-height: 1.2;
  white-space: pre-line;
  font-size: calc(clamp(1.7rem, 7vw, 2.4rem) * var(--s, 1));
  font-size: calc(clamp(1.7rem, 8cqw, 3rem) * var(--s, 1));
}
.gs-h1.gs-tall, .gs-script.gs-tall, .gs-sign.gs-tall { line-height: 1.32; letter-spacing: 0; }
.gs-body {
  font-size: calc(clamp(1rem, 4vw, 1.1rem) * var(--s, 1));
  font-size: calc(clamp(1rem, 4.3cqw, 1.28rem) * var(--s, 1));
  line-height: 1.75;
  color: var(--gs-text);
  opacity: 0.9;
  text-wrap: pretty;
  overflow-wrap: anywhere;
}
.gs-body p + p { margin-top: 0.9em; }
.gs-quote {
  font-family: var(--gs-font-h);
  font-style: italic;
  font-size: calc(clamp(1.1rem, 4.6vw, 1.45rem) * var(--s, 1));
  font-size: calc(clamp(1.1rem, 5cqw, 1.7rem) * var(--s, 1));
  line-height: 1.6;
  color: var(--gs-text);
  overflow-wrap: anywhere;
}
.gs-quote p + p { margin-top: 0.9em; }
.gs-orn {
  display: flex; align-items: center; justify-content: center; gap: 0.9rem;
  margin: 1.1rem 0; color: var(--gs-primary); font-size: 1rem;
}
.gs-orn::before, .gs-orn::after {
  content: ""; height: 1px; width: 3.2rem;
  background: linear-gradient(90deg, transparent, var(--gs-primary));
}
.gs-orn::after { transform: scaleX(-1); }
.gs-left .gs-orn { justify-content: flex-start; }
.gs-left .gs-orn::before { display: none; }

.gs-card {
  position: relative;
  padding: 1.5rem;
  border-radius: 1.25rem;
  background: var(--gs-surface);
  border: 1px solid var(--gs-border);
}
.gs-root[data-card="glass"] .gs-card { backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }
.gs-root[data-card="outline"] .gs-card { background: transparent; border-radius: 2px; }
.gs-root[data-card="soft"] .gs-card {
  border-radius: 1.75rem;
  box-shadow: 0 24px 60px -28px color-mix(in srgb, var(--gs-primary) 60%, transparent);
}
.gs-root[data-card="brutal"] .gs-card {
  border: 2.5px solid var(--gs-border); border-radius: 1rem; box-shadow: 5px 5px 0 var(--gs-border);
}
.gs-root[data-card="paper"] .gs-card {
  border-radius: 6px;
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.05), 0 22px 40px -24px rgba(67, 38, 15, 0.55);
  background-image: repeating-linear-gradient(transparent 0 33px, rgba(180, 83, 9, 0.09) 33px 34px);
}

.gs-item { display: flex; align-items: flex-start; gap: 0.75rem; padding: 1rem; }
.gs-num { margin-top: 0.125rem; font-family: var(--gs-font-h); font-size: 0.875rem; line-height: 1.25rem; font-weight: 700; font-variant-numeric: tabular-nums; color: var(--gs-primary); }
.gs-item-text { font-size: 1rem; line-height: 1.75; color: var(--gs-text); overflow-wrap: anywhere; }

.gs-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 0.55rem;
  margin-top: 1.8rem;
  padding: 0.95rem 1.9rem;
  border-radius: 999px;
  border: 0;
  background: var(--gs-primary);
  color: var(--gs-on-primary);
  font-family: var(--gs-font-b);
  font-weight: 600;
  font-size: calc(1rem * var(--s, 1));
  cursor: pointer;
  box-shadow: 0 14px 34px -12px color-mix(in srgb, var(--gs-primary) 80%, transparent);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.gs-btn:hover { transform: translateY(-2px) scale(1.02); }
.gs-btn:active { transform: scale(0.98); }
.gs-root[data-theme="friendship-forever"] .gs-btn {
  border: 2.5px solid #1f1b3a; box-shadow: 4px 4px 0 #1f1b3a; border-radius: 14px; color: #fff;
}
.gs-root[data-theme="luxury-black"] .gs-btn {
  background: transparent; color: var(--gs-primary); border: 1px solid var(--gs-accent); border-radius: 0;
  letter-spacing: 0.22em; text-transform: uppercase; font-size: 0.78rem; box-shadow: none;
}
.gs-root[data-theme="luxury-black"] .gs-btn:hover { background: var(--gs-accent); color: #000; }
.gs-root[data-theme="midnight-gold"] .gs-btn { border-radius: 2px; letter-spacing: 0.14em; text-transform: uppercase; font-size: 0.8rem; }
.gs-root[data-theme="royal-celebration"] .gs-btn { letter-spacing: 0.12em; text-transform: uppercase; font-size: 0.8rem; }
.gs-root[data-theme="minimal-white"] .gs-btn { box-shadow: none; }

/* theme frames */
.gs-root[data-theme="royal-celebration"]::after,
.gs-root[data-theme="midnight-gold"]::after,
.gs-root[data-theme="luxury-black"]::after {
  content: ""; position: absolute; inset: 12px; pointer-events: none; z-index: 6;
  border: 1px solid var(--gs-border);
}
.gs-root[data-theme="royal-celebration"]::after { inset: 14px; box-shadow: inset 0 0 0 5px transparent, inset 0 0 0 6px var(--gs-border); }
.gs-root[data-theme="luxury-black"]::after { inset: 20px; border-color: rgba(200, 169, 139, 0.25); }

.gs-photo {
  background: #fff; padding: 0.4rem 0.4rem 0.2rem; border-radius: 6px;
  box-shadow: 0 14px 30px -14px rgba(0, 0, 0, 0.5);
}
.gs-photo img { display: block; width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 3px; background: #ddd; }
.gs-photo figcaption { color: #333; font-family: var(--gs-font-s); font-size: 1.05rem; text-align: center; padding: 0.35rem 0.2rem 0.3rem; line-height: 1.2; }
.gs-root[data-card="glass"] .gs-photo, .gs-root[data-card="outline"] .gs-photo { background: var(--gs-surface); border: 1px solid var(--gs-border); box-shadow: none; }
.gs-root[data-card="glass"] .gs-photo figcaption, .gs-root[data-card="outline"] .gs-photo figcaption { color: var(--gs-text); }

.gs-nav-btn {
  display: inline-flex; align-items: center; gap: 0.35rem;
  min-height: 2.6rem; padding: 0 1rem; border-radius: 999px;
  background: var(--gs-surface); color: var(--gs-text);
  border: 1px solid var(--gs-border); font-size: 0.85rem; font-weight: 500; font-family: var(--gs-font-b);
  backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); cursor: pointer;
  transition: transform 0.15s ease, opacity 0.2s ease, background 0.2s ease;
}
.gs-nav-btn:hover:not(:disabled) { transform: translateY(-1px); }
.gs-nav-btn:disabled { opacity: 0; pointer-events: none; }
.gs-nav-btn--primary { background: var(--gs-primary); color: var(--gs-on-primary); border-color: transparent; font-weight: 600; }
.gs-dot { height: 0.5rem; width: 0.5rem; padding: 0; border: 0; border-radius: 999px; background: var(--gs-border); cursor: pointer; transition: all 0.3s ease; }
.gs-dot[data-active] { width: 1.625rem; background: var(--gs-primary); }
.gs-root[data-theme="friendship-forever"] .gs-nav-btn { border-width: 2px; }
.gs-root[data-theme="luxury-black"] .gs-nav-btn, .gs-root[data-theme="midnight-gold"] .gs-nav-btn { border-radius: 2px; text-transform: uppercase; letter-spacing: 0.12em; font-size: 0.72rem; }

/* ---------------------------------------------------------------- premium theme details */

/* gilded corner brackets on a fine frame */
.gs-root[data-theme="golden-bokeh"]::after,
.gs-root[data-theme="royal-amethyst"]::after {
  content: ""; position: absolute; inset: 14px; pointer-events: none; z-index: 6;
  border: 1px solid var(--gs-border);
  --gs-c: linear-gradient(var(--gs-primary), var(--gs-primary));
  background:
    var(--gs-c) 0 0 / 22px 3px no-repeat, var(--gs-c) 0 0 / 3px 22px no-repeat,
    var(--gs-c) 100% 0 / 22px 3px no-repeat, var(--gs-c) 100% 0 / 3px 22px no-repeat,
    var(--gs-c) 0 100% / 22px 3px no-repeat, var(--gs-c) 0 100% / 3px 22px no-repeat,
    var(--gs-c) 100% 100% / 22px 3px no-repeat, var(--gs-c) 100% 100% / 3px 22px no-repeat;
}
/* fine double-line frames */
.gs-root[data-theme="blush-gold"]::after,
.gs-root[data-theme="winter-silver"]::after {
  content: ""; position: absolute; inset: 14px; pointer-events: none; z-index: 6;
  border: 1px solid var(--gs-border); outline: 1px solid var(--gs-border); outline-offset: -7px;
}
/* rounded, glowing party frames */
.gs-root[data-theme="sunset-party"]::after,
.gs-root[data-theme="disco-night"]::after {
  content: ""; position: absolute; inset: 12px; pointer-events: none; z-index: 6; border-radius: 26px;
  border: 1.5px solid rgba(255, 255, 255, 0.4); box-shadow: 0 0 26px -6px rgba(255, 255, 255, 0.35), inset 0 0 26px -14px rgba(255, 255, 255, 0.5);
}
.gs-root[data-theme="holo-dream"]::after,
.gs-root[data-theme="candy-pop"]::after {
  content: ""; position: absolute; inset: 12px; pointer-events: none; z-index: 6; border-radius: 26px;
  border: 2px solid rgba(255, 255, 255, 0.95); box-shadow: 0 0 0 1px color-mix(in srgb, var(--gs-primary) 16%, transparent), 0 10px 30px -14px color-mix(in srgb, var(--gs-primary) 45%, transparent);
}

/* foil / gradient lettering. Colours come from the theme variables, so editing the theme colours recolours the foil too. */
.gs-root[data-theme="golden-bokeh"] :is(.gs-h1:not([style*="color:"]), .gs-foil),
.gs-root[data-theme="royal-amethyst"] :is(.gs-h1:not([style*="color:"]), .gs-foil) {
  background-image: linear-gradient(180deg, color-mix(in srgb, var(--gs-primary) 24%, #fff) 0%, var(--gs-primary) 50%, color-mix(in srgb, var(--gs-primary) 60%, #4a2a00) 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 2px 14px color-mix(in srgb, var(--gs-primary) 34%, transparent));
}
.gs-root[data-theme="blush-gold"] :is(.gs-h1:not([style*="color:"]), .gs-foil) {
  background-image: linear-gradient(180deg, color-mix(in srgb, var(--gs-primary) 78%, #3a2100) 0%, color-mix(in srgb, var(--gs-primary) 45%, #3a2100) 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-fill-color: transparent;
}
.gs-root[data-theme="winter-silver"] :is(.gs-h1:not([style*="color:"]), .gs-foil) {
  background-image: linear-gradient(180deg, #ffffff 0%, color-mix(in srgb, var(--gs-text) 72%, var(--gs-accent)) 55%, color-mix(in srgb, var(--gs-text) 42%, var(--gs-accent)) 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 2px 14px rgba(143, 211, 255, 0.35));
}
.gs-root[data-theme="holo-dream"] :is(.gs-h1:not([style*="color:"]), .gs-foil) {
  background-image: linear-gradient(100deg, var(--gs-primary) 0%, var(--gs-accent) 58%, #e8590c 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-fill-color: transparent;
}
.gs-root[data-theme="candy-pop"] :is(.gs-h1:not([style*="color:"]), .gs-foil) {
  background-image: linear-gradient(100deg, var(--gs-primary) 0%, var(--gs-accent) 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-fill-color: transparent;
}
.gs-root[data-theme="sunset-party"] .gs-h1,
.gs-root[data-theme="disco-night"] .gs-h1 { text-shadow: 0 2px 22px rgba(255, 46, 147, 0.55), 0 1px 0 rgba(0, 0, 0, 0.18); }
.gs-root[data-theme="golden-bokeh"] .gs-script,
.gs-root[data-theme="royal-amethyst"] .gs-script { text-shadow: 0 0 24px color-mix(in srgb, var(--gs-primary) 40%, transparent); }
.gs-root[data-theme="disco-night"] .gs-script,
.gs-root[data-theme="sunset-party"] .gs-script { text-shadow: 0 0 20px rgba(255, 225, 77, 0.45); }
.gs-root[data-theme="golden-sunrise"] .gs-h1,
.gs-root[data-theme="golden-sunrise"] .gs-script { text-shadow: 0 2px 22px rgba(40, 10, 60, 0.5); }

/* buttons */
.gs-root[data-theme="golden-bokeh"] .gs-btn,
.gs-root[data-theme="royal-amethyst"] .gs-btn { background: linear-gradient(180deg, color-mix(in srgb, var(--gs-primary) 68%, #fff) 0%, var(--gs-primary) 55%, color-mix(in srgb, var(--gs-primary) 82%, #000) 100%); }
.gs-root[data-theme="blush-gold"] .gs-btn { background: linear-gradient(180deg, var(--gs-primary) 0%, color-mix(in srgb, var(--gs-primary) 80%, #000) 100%); }
.gs-root[data-theme="golden-sunrise"] .gs-btn { background: linear-gradient(180deg, color-mix(in srgb, var(--gs-primary) 65%, #fff) 0%, var(--gs-primary) 100%); }
.gs-root[data-theme="aurora-borealis"] .gs-btn { background: linear-gradient(135deg, var(--gs-primary), var(--gs-accent)); }
.gs-root[data-theme="sunset-party"] .gs-btn { background: linear-gradient(180deg, #ffe680 0%, var(--gs-primary) 100%); box-shadow: 0 12px 30px -10px rgba(255, 210, 63, 0.75); }
.gs-root[data-theme="disco-night"] .gs-btn { background: linear-gradient(90deg, #ff3fd8, var(--gs-primary)); box-shadow: 0 12px 32px -10px rgba(255, 63, 216, 0.8); }
.gs-root[data-theme="holo-dream"] .gs-btn { background: linear-gradient(100deg, var(--gs-primary), var(--gs-accent)); box-shadow: 0 12px 30px -12px color-mix(in srgb, var(--gs-primary) 70%, transparent); }
.gs-root[data-theme="candy-pop"] .gs-btn { background: linear-gradient(100deg, var(--gs-primary), var(--gs-accent)); box-shadow: 0 12px 28px -12px color-mix(in srgb, var(--gs-primary) 70%, transparent); }
.gs-root[data-theme="winter-silver"] .gs-btn { background: linear-gradient(180deg, #ffffff 0%, #bcd0f5 100%); box-shadow: 0 12px 30px -12px rgba(143, 211, 255, 0.6); }
.gs-root[data-theme="golden-bokeh"] .gs-nav-btn,
.gs-root[data-theme="royal-amethyst"] .gs-nav-btn { border-radius: 999px; }

/* a soft light sweeps across the main button every few seconds (transform only, so it stays smooth) */
.gs-root[data-theme="golden-bokeh"] .gs-btn, .gs-root[data-theme="sunset-party"] .gs-btn, .gs-root[data-theme="royal-amethyst"] .gs-btn,
.gs-root[data-theme="blush-gold"] .gs-btn, .gs-root[data-theme="holo-dream"] .gs-btn, .gs-root[data-theme="disco-night"] .gs-btn,
.gs-root[data-theme="candy-pop"] .gs-btn, .gs-root[data-theme="winter-silver"] .gs-btn, .gs-root[data-theme="golden-sunrise"] .gs-btn,
.gs-root[data-theme="aurora-borealis"] .gs-btn { position: relative; overflow: hidden; }
.gs-root[data-theme="golden-bokeh"] .gs-btn::after, .gs-root[data-theme="sunset-party"] .gs-btn::after, .gs-root[data-theme="royal-amethyst"] .gs-btn::after,
.gs-root[data-theme="blush-gold"] .gs-btn::after, .gs-root[data-theme="holo-dream"] .gs-btn::after, .gs-root[data-theme="disco-night"] .gs-btn::after,
.gs-root[data-theme="candy-pop"] .gs-btn::after, .gs-root[data-theme="winter-silver"] .gs-btn::after, .gs-root[data-theme="golden-sunrise"] .gs-btn::after,
.gs-root[data-theme="aurora-borealis"] .gs-btn::after {
  content: ""; position: absolute; top: -30%; bottom: -30%; left: 0; width: 38%; pointer-events: none;
  background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.62), transparent);
  transform: translateX(-180%) skewX(-18deg);
  animation: gs-sheen 4.4s ease-in-out 1.4s infinite;
}
@keyframes gs-sheen { 0% { transform: translateX(-180%) skewX(-18deg); } 45%, 100% { transform: translateX(430%) skewX(-18deg); } }

/* slow drifting light behind the content (transform only) */
.gs-root[data-theme="sunset-party"]::before, .gs-root[data-theme="disco-night"]::before, .gs-root[data-theme="holo-dream"]::before,
.gs-root[data-theme="golden-bokeh"]::before, .gs-root[data-theme="aurora-borealis"]::before, .gs-root[data-theme="winter-silver"]::before {
  content: ""; position: absolute; inset: -25%; z-index: 0; pointer-events: none; will-change: transform;
  animation: gs-drift 18s ease-in-out infinite alternate;
}
.gs-root[data-theme="sunset-party"]::before { background: radial-gradient(38% 28% at 28% 30%, rgba(255, 255, 255, 0.16), transparent 70%), radial-gradient(34% 26% at 74% 68%, rgba(255, 210, 63, 0.18), transparent 70%); }
.gs-root[data-theme="disco-night"]::before { background: radial-gradient(34% 26% at 30% 34%, rgba(93, 240, 255, 0.16), transparent 70%), radial-gradient(34% 26% at 72% 64%, rgba(255, 63, 216, 0.18), transparent 70%); }
.gs-root[data-theme="holo-dream"]::before { background: radial-gradient(36% 28% at 30% 30%, rgba(255, 255, 255, 0.5), transparent 70%), radial-gradient(34% 26% at 72% 70%, rgba(255, 190, 235, 0.35), transparent 70%); }
.gs-root[data-theme="golden-bokeh"]::before { background: radial-gradient(30% 22% at 30% 28%, rgba(255, 214, 130, 0.16), transparent 70%), radial-gradient(34% 24% at 74% 66%, rgba(255, 190, 90, 0.14), transparent 70%); }
.gs-root[data-theme="aurora-borealis"]::before { background: radial-gradient(40% 24% at 30% 22%, rgba(94, 234, 212, 0.2), transparent 70%), radial-gradient(36% 26% at 72% 40%, rgba(180, 156, 255, 0.18), transparent 70%); }
.gs-root[data-theme="winter-silver"]::before { background: radial-gradient(34% 24% at 32% 26%, rgba(200, 225, 255, 0.18), transparent 70%), radial-gradient(30% 22% at 70% 66%, rgba(143, 211, 255, 0.16), transparent 70%); }
@keyframes gs-drift { from { transform: translate3d(-4%, -3%, 0) scale(1); } to { transform: translate3d(5%, 4%, 0) scale(1.08); } }

/* glass depth */
.gs-root[data-theme="golden-bokeh"] .gs-card, .gs-root[data-theme="sunset-party"] .gs-card, .gs-root[data-theme="royal-amethyst"] .gs-card,
.gs-root[data-theme="disco-night"] .gs-card, .gs-root[data-theme="winter-silver"] .gs-card {
  box-shadow: 0 26px 60px -30px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.24);
}
.gs-root[data-theme="holo-dream"] .gs-card { box-shadow: 0 26px 60px -28px rgba(106, 69, 245, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.95); }

/* gallery thumbnails stay still (20 animations at once would be wasteful) */
.gs-thumb::before, .gs-thumb .gs-btn::after { animation: none !important; }
.gs-thumb .gs-btn::after { display: none; }
@media (prefers-reduced-motion: reduce) {
  .gs-root::before, .gs-root .gs-btn::after { animation: none !important; }
  .gs-root .gs-btn::after { display: none; }
}

.gs-rise { animation: gs-rise 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) both; }
@keyframes gs-rise { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
.gs-float { position: absolute; pointer-events: none; color: var(--gs-primary); opacity: 0.1; animation: gs-float 9s ease-in-out infinite; user-select: none; line-height: 1; }
@keyframes gs-float { 0%, 100% { transform: translateY(0) rotate(0); } 50% { transform: translateY(-22px) rotate(10deg); } }
.gs-pulse { animation: gs-pulse 2.6s ease-in-out infinite; }
@keyframes gs-pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.06); } }
@media (prefers-reduced-motion: reduce) {
  .gs-rise, .gs-float, .gs-pulse { animation: none; }
}

.gs-editable [data-field] { cursor: pointer; outline: 1.5px dashed transparent; outline-offset: 5px; transition: outline-color 0.15s; }
:where(.gs-editable [data-field]) { border-radius: 6px; } /* zero specificity: buttons and tiles keep their own shape */
.gs-editable [data-field]:hover { outline-color: color-mix(in srgb, var(--gs-accent) 80%, transparent); }
.gs-editable [data-field][data-selected="true"] { outline: 2px solid #6366f1; }
.gs-editable { cursor: default; }

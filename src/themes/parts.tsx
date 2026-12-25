/** Small pieces of artwork shared by several themes. */

/** Pixel art: one string per row, one letter per pixel ("." = empty), `ink` maps letters to colours. */
export function Pixels({ map, ink, className }: { map: string[]; ink: Record<string, string>; className?: string }) {
  return (
    <svg className={className} viewBox={`0 0 ${map[0].length} ${map.length}`} shapeRendering="crispEdges">
      {map.flatMap((row, y) =>
        [...row.matchAll(/([a-z])\1*/g)].map((run) => <rect key={`${y}-${run.index}`} x={run.index} y={y} width={run[0].length} height="1.03" fill={ink[run[1]]} />),
      )}
    </svg>
  );
}

const MOUTHS = {
  smile: 'M-6 0q6 6.500 12 0',
  cat: 'M-8 0q4 5 8 0 4 5 8 0',
  open: 'M-6-1h12q0 9-6 9t-6-9z',
  tiny: 'M-3 0q3 3 6 0',
  none: '',
};

/** A friendly face (blinking eyes, rosy cheeks, mouth), centred on x, y. */
export function Face({ x, y, s = 1, gap = 17, mouth = 'smile', ink = '#4a3530', blush = '#ff8fa6', delay = 0 }: { x: number; y: number; s?: number; gap?: number; mouth?: keyof typeof MOUTHS; ink?: string; blush?: string; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="kit-eyes" fill={ink} style={{ animationDelay: `${delay}s` }}>
        <ellipse cx={-gap} rx="4.400" ry="5.800" />
        <ellipse cx={gap} rx="4.400" ry="5.800" />
        <circle cx={-gap + 1.500} cy="-2.300" r="1.600" fill="#fff" />
        <circle cx={gap + 1.500} cy="-2.300" r="1.600" fill="#fff" />
      </g>
      <g transform="translate(0 7)">
        {mouth !== 'none' && <path d={MOUTHS[mouth]} fill={mouth === 'open' ? '#c23a4b' : 'none'} stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />}
      </g>
      <ellipse cx={-gap - 8} cy="9" rx="5.500" ry="3.500" fill={blush} opacity=".7" />
      <ellipse cx={gap + 8} cy="9" rx="5.500" ry="3.500" fill={blush} opacity=".7" />
    </g>
  );
}

export function Cloud({ className, fill = '#fff' }: { className?: string; fill?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 46">
      <path d="M16 44a15 15 0 0 1 2-30 23 23 0 0 1 43-6 18 18 0 0 1 31 9 14 14 0 0 1 12 27z" fill={fill} />
    </svg>
  );
}

/** Party hat; its brim is centred on 0,0. */
export function PartyHat({ x, y, s = 1, r = 0, a = '#ff7d9c', b = '#fff3b0' }: { x: number; y: number; s?: number; r?: number; a?: string; b?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M0-34 16 0q-16 6-32 0z" fill={a} />
      <path d="M-6-20 7-16M-10-9 13-4" stroke={b} strokeWidth="4.500" />
      <circle cy="-35" r="5.500" fill="#ffd166" />
    </g>
  );
}

/** Points along a hanging string: x and y in percent of the drawing, `sag` = how deep it hangs. */
export function garland(n: number, width: number, sag: number, arcs = 1): { x: number; y: number }[] {
  return Array.from({ length: n }, (_, i) => {
    const t = (i + 0.5) / n;
    const u = (t * arcs) % 1;
    return { x: t * width, y: 4 * u * (1 - u) * sag };
  });
}

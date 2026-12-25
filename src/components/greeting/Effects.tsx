import { useEffect, useRef } from 'react';

type Shape = 'heart' | 'leaf' | 'petal' | 'dot' | 'square';

export interface EffectsProps {
  fireworks: boolean;
  particles: boolean;
  stars: boolean;
  glyph: string;
  /** draw this shape instead of the glyph */
  shape?: Shape;
  colors: string[];
  starColor: string;
  /** increment to trigger a confetti burst */
  burst: number;
}

interface Piece {
  x: number; y: number; vx: number; vy: number; size: number; rot: number; vr: number; color: string; life: number; max: number; phase: number;
}

const rand = (a: number, b: number) => a + Math.random() * (b - a);

function drawShape(ctx: CanvasRenderingContext2D, shape: Shape, s: number) {
  ctx.beginPath();
  if (shape === 'dot') ctx.arc(0, 0, s * 0.26, 0, Math.PI * 2);
  else if (shape === 'square') ctx.rect(-s * 0.26, -s * 0.26, s * 0.52, s * 0.52);
  else if (shape === 'petal') {
    ctx.moveTo(0, s * 0.42);
    ctx.bezierCurveTo(-s * 0.5, s * 0.1, -s * 0.36, -s * 0.42, -s * 0.08, -s * 0.38);
    ctx.lineTo(0, -s * 0.26);
    ctx.lineTo(s * 0.08, -s * 0.38);
    ctx.bezierCurveTo(s * 0.36, -s * 0.42, s * 0.5, s * 0.1, 0, s * 0.42);
  } else if (shape === 'heart') {
    ctx.moveTo(0, s * 0.42);
    ctx.bezierCurveTo(-s * 0.75, -s * 0.08, -s * 0.38, -s * 0.62, 0, -s * 0.22);
    ctx.bezierCurveTo(s * 0.38, -s * 0.62, s * 0.75, -s * 0.08, 0, s * 0.42);
  } else {
    ctx.moveTo(-s * 0.6, 0);
    ctx.quadraticCurveTo(0, -s * 0.42, s * 0.6, 0);
    ctx.quadraticCurveTo(0, s * 0.42, -s * 0.6, 0);
  }
  ctx.fill();
}

/** One lightweight canvas for fireworks, falling glyphs, twinkling stars and confetti. */
export default function Effects(props: EffectsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const propsRef = useRef(props);
  const sizeRef = useRef({ w: 0, h: 0 });
  const confetti = useRef<Piece[]>([]);
  const lastBurst = useRef(props.burst);

  useEffect(() => {
    propsRef.current = props;
  });

  useEffect(() => {
    if (props.burst === lastBurst.current) return;
    lastBurst.current = props.burst;
    const { w, h } = sizeRef.current;
    if (!w) return;
    const colors = propsRef.current.colors;
    for (const side of [0, 1]) {
      for (let i = 0; i < 55; i++) {
        const angle = -rand(0.8, 1.4);
        const speed = rand(520, 980);
        confetti.current.push({
          x: side ? w * 0.96 : w * 0.04,
          y: h * 0.85,
          vx: Math.cos(angle) * speed * (side ? -1 : 1),
          vy: Math.sin(angle) * speed,
          size: rand(6, 11),
          rot: rand(0, Math.PI * 2),
          vr: rand(-8, 8),
          color: colors[Math.floor(Math.random() * colors.length)] ?? '#fff',
          life: 0,
          max: rand(3, 5),
          phase: rand(0, 6),
        });
      }
    }
  }, [props.burst]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const parent = canvas.parentElement!;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      sizeRef.current = { w, h };
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(parent);

    let falling: Piece[] = [];
    let stars: { x: number; y: number; r: number; p: number; s: number }[] = [];
    let rockets: { x: number; y: number; ty: number; vy: number; color: string }[] = [];
    let sparks: Piece[] = [];
    let nextRocket = 0.4;
    let drawn = false;
    let last = performance.now();
    let raf = 0;
    let running = false;
    let onScreen = true;

    const frame = (now: number) => {
      if (!running) return;
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const p = propsRef.current;
      const { w, h } = sizeRef.current;
      const active = p.fireworks || p.particles || p.stars || confetti.current.length > 0 || sparks.length > 0 || rockets.length > 0;
      if (!active) {
        if (drawn) {
          ctx.clearRect(0, 0, w, h);
          drawn = false;
        }
        falling = [];
        stars = [];
        return;
      }
      drawn = true;
      ctx.clearRect(0, 0, w, h);

      // ---- stars
      if (p.stars) {
        const want = w < 500 ? 36 : 70;
        while (stars.length < want) stars.push({ x: rand(0, w), y: rand(0, h), r: rand(0.5, 1.8), p: rand(0, 6.28), s: rand(0.6, 2) });
        ctx.fillStyle = p.starColor;
        for (const s of stars) {
          s.p += dt * s.s;
          ctx.globalAlpha = 0.25 + 0.65 * Math.abs(Math.sin(s.p));
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, 6.283);
          ctx.fill();
        }
      } else stars = [];

      // ---- falling glyphs
      if (p.particles) {
        const want = w < 500 ? 16 : 28;
        while (falling.length < want) {
          falling.push({ x: rand(0, w), y: rand(-h * 0.3, h), vx: 0, vy: rand(22, 55), size: rand(10, 22), rot: rand(0, 6), vr: rand(-0.8, 0.8), color: p.colors[Math.floor(Math.random() * p.colors.length)] ?? '#fff', life: 0, max: 0, phase: rand(0, 6) });
        }
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (const f of falling) {
          f.y += f.vy * dt;
          f.phase += dt;
          f.x += Math.sin(f.phase) * 14 * dt;
          f.rot += f.vr * dt;
          if (f.y > h + 30) {
            f.y = -20;
            f.x = rand(0, w);
          }
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(f.rot * 0.4);
          ctx.globalAlpha = 0.55;
          ctx.fillStyle = f.color;
          if (p.shape) drawShape(ctx, p.shape, f.size);
          else {
            ctx.font = `${f.size}px serif`;
            ctx.fillText(p.glyph, 0, 0);
          }
          ctx.restore();
        }
      } else falling = [];

      // ---- fireworks
      if (p.fireworks) {
        nextRocket -= dt;
        if (nextRocket <= 0 && rockets.length < 2) {
          nextRocket = rand(1.1, 2.3);
          rockets.push({ x: rand(w * 0.15, w * 0.85), y: h, ty: rand(h * 0.12, h * 0.45), vy: -rand(h * 0.55, h * 0.8), color: p.colors[Math.floor(Math.random() * p.colors.length)] ?? '#fff' });
        }
      }
      ctx.globalAlpha = 1;
      rockets = rockets.filter((r) => {
        r.y += r.vy * dt;
        ctx.strokeStyle = r.color;
        ctx.globalAlpha = 0.8;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x, r.y + 14);
        ctx.stroke();
        if (r.y <= r.ty) {
          const n = w < 500 ? 38 : 56;
          const palette = p.colors;
          for (let i = 0; i < n; i++) {
            const a = (i / n) * Math.PI * 2 + rand(-0.05, 0.05);
            const sp = rand(60, 190);
            sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, size: rand(1.4, 2.8), rot: 0, vr: 0, color: Math.random() < 0.7 ? r.color : palette[Math.floor(Math.random() * palette.length)] ?? r.color, life: 0, max: rand(1, 1.7), phase: 0 });
          }
          return false;
        }
        return true;
      });
      sparks = sparks.filter((s) => {
        s.life += dt;
        if (s.life >= s.max) return false;
        s.vy += 95 * dt;
        s.vx *= 0.985;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        ctx.globalAlpha = 1 - s.life / s.max;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, 6.283);
        ctx.fill();
        return true;
      });

      // ---- confetti
      confetti.current = confetti.current.filter((c) => {
        c.life += dt;
        c.vy += 900 * dt;
        c.vx *= 0.985;
        c.vy *= 0.992;
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        c.rot += c.vr * dt;
        if (c.life > c.max || c.y > h + 20) return false;
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.globalAlpha = Math.min(1, (c.max - c.life) * 1.5);
        ctx.fillStyle = c.color;
        ctx.scale(1, Math.abs(Math.cos(c.rot * 1.3)) * 0.8 + 0.2);
        ctx.fillRect(-c.size / 2, -c.size / 4, c.size, c.size / 2);
        ctx.restore();
        return true;
      });
      ctx.globalAlpha = 1;
    };
    // Only animate while the canvas is actually visible: keeps page scrolling smooth and saves battery.
    const start = () => {
      if (running || !onScreen || document.hidden) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    io.observe(canvas);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVisibility);
    start();
    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-[1] h-full w-full" aria-hidden />;
}

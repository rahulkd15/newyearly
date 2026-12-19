/**
 * Sound effects for greeting websites, synthesized live (no audio files).
 *
 *  - fireworks: a rocket whistle on launch, then at the exact moment of the burst a bang + body thump,
 *    a shower of crackle and a few glitter pings, panned to where the burst is on screen
 *  - confetti pop, soft page-turn whoosh, a gentle bell chime
 *
 * Every call is silent unless the visitor has tapped the sound / play button (see hub.audible()).
 */
import { hub } from './audio';

const rand = (a: number, b: number) => a + Math.random() * (b - a);

/** Soft-clipping curve: adds harmonics to a bass thump so small phone speakers can still reproduce it. */
let satCurve: Float32Array<ArrayBuffer> | null = null;
function saturation(): Float32Array<ArrayBuffer> {
  if (!satCurve) {
    satCurve = new Float32Array(new ArrayBuffer(1024 * 4));
    for (let i = 0; i < 1024; i++) {
      const x = (i / 1023) * 2 - 1;
      satCurve[i] = Math.tanh(x * 3.2) / Math.tanh(3.2);
    }
  }
  return satCurve;
}

class Sfx {
  private launches = 0;
  private bursts = 0;
  private lastPage = 0;

  private get ctx() {
    return hub.ctx as BaseAudioContext;
  }

  /** gain that is silent until its envelope starts (a plain gain defaults to 1 and clicks) */
  private env() {
    const g = this.ctx.createGain();
    g.gain.value = 0;
    return g;
  }

  private noise(t: number, dur: number) {
    const s = this.ctx.createBufferSource();
    s.buffer = hub.noise;
    s.start(t, Math.random() * 1.8);
    s.stop(t + dur + 0.03);
    return s;
  }

  private osc(type: OscillatorType, freq: number, t: number, end: number) {
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    o.start(t);
    o.stop(end);
    return o;
  }

  /** Routes a voice to the effects bus with stereo position and an amount of room reverb. */
  private out(node: AudioNode, pan = 0, wet = 0.2) {
    const c = this.ctx;
    let tail: AudioNode = node;
    if (typeof c.createStereoPanner === 'function') {
      const p = c.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, pan));
      node.connect(p);
      tail = p;
    }
    tail.connect(hub.sfxIn);
    if (wet > 0) {
      const w = c.createGain();
      w.gain.value = wet;
      tail.connect(w);
      w.connect(hub.reverbIn);
    }
  }

  private decay(g: GainNode, t: number, attack: number, peak: number, decay: number) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(Math.max(peak, 0.0002), t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + Math.max(decay, 0.02));
  }

  private bellPing(freq: number, t: number, vol: number, pan = 0, wet = 0.6) {
    const c = this.ctx;
    const car = this.osc('sine', freq, t, t + 1.3);
    const mod = this.osc('sine', freq * 3.5, t, t + 1.3);
    const mg = c.createGain();
    mg.gain.setValueAtTime(freq * 1.6, t);
    mg.gain.exponentialRampToValueAtTime(freq * 0.05, t + 0.8);
    mod.connect(mg);
    mg.connect(car.frequency);
    const g = this.env();
    this.decay(g, t, 0.003, vol, 1.1);
    car.connect(g);
    this.out(g, pan, wet);
  }

  /* ------------------------------------------------------------ fireworks */

  /** A rocket leaves the ground. flight = seconds until it bursts; x = 0 (left) to 1 (right). */
  launch(x: number, flight: number) {
    if (!hub.audible() || this.launches >= 4) return;
    const c = this.ctx;
    const t = c.currentTime + 0.005;
    const dur = Math.max(0.35, Math.min(2.4, flight));
    this.launches++;
    window.setTimeout(() => this.launches--, dur * 1000);
    const pan = (x - 0.5) * 1.5;

    // ignition "fwoosh"
    const lp = c.createBiquadFilter();
    lp.type = 'bandpass';
    lp.frequency.value = 650;
    lp.Q.value = 0.9;
    const fg = this.env();
    this.decay(fg, t, 0.02, 0.07, 0.32);
    this.noise(t, 0.4).connect(lp);
    lp.connect(fg);
    this.out(fg, pan, 0.12);

    // whistle: a narrow band of noise rising in pitch as the rocket climbs, fading just before the burst
    const bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 14;
    bp.frequency.setValueAtTime(700, t);
    bp.frequency.exponentialRampToValueAtTime(3200, t + dur);
    const wg = this.env();
    wg.gain.setValueAtTime(0.0001, t);
    wg.gain.linearRampToValueAtTime(0.2, t + Math.min(0.25, dur * 0.3));
    wg.gain.setValueAtTime(0.2, t + dur * 0.82);
    wg.gain.linearRampToValueAtTime(0.0001, t + dur);
    this.noise(t, dur).connect(bp);
    bp.connect(wg);
    this.out(wg, pan, 0.1);
  }

  /**
   * The burst itself. size: 0 (small) to 1 (huge). height: 0 (top of screen, far away) to 1 (low, close).
   * Call this on the same frame the sparks appear so picture and sound line up.
   */
  burst(x: number, size: number, height = 0.5) {
    if (!hub.audible()) return;
    const c = this.ctx;
    const t = c.currentTime + 0.004;
    const pan = (x - 0.5) * 1.6;
    const level = (0.5 + 0.5 * size) * (0.78 + 0.22 * height);
    const crowded = this.bursts >= 4;
    this.bursts++;
    window.setTimeout(() => this.bursts--, 1300);

    // 1. the sharp "crack" of the shell
    const hp = c.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 1700;
    const cg = this.env();
    this.decay(cg, t, 0.001, 0.5 * level, 0.08);
    this.noise(t, 0.12).connect(hp);
    hp.connect(cg);
    this.out(cg, pan, 0.45);

    // 2. the boom: low thump (felt on speakers) + mid-range body (so it is audible on phone speakers too)
    const boom = this.osc('sine', 130, t, t + 1);
    boom.frequency.setValueAtTime(130, t);
    boom.frequency.exponentialRampToValueAtTime(44, t + 0.4);
    const sat = c.createWaveShaper();
    sat.curve = saturation();
    sat.oversample = '2x';
    const bg = this.env();
    this.decay(bg, t, 0.004, 0.3 * level, 0.7);
    boom.connect(sat);
    sat.connect(bg);
    this.out(bg, pan * 0.5, 0.35);

    const body = this.osc('triangle', 230, t, t + 0.4);
    body.frequency.setValueAtTime(230, t);
    body.frequency.exponentialRampToValueAtTime(85, t + 0.18);
    const yg = this.env();
    this.decay(yg, t, 0.003, 0.55 * level, 0.24);
    body.connect(yg);
    this.out(yg, pan * 0.6, 0.3);

    const lpn = c.createBiquadFilter();
    lpn.type = 'lowpass';
    lpn.frequency.setValueAtTime(2600, t);
    lpn.frequency.exponentialRampToValueAtTime(320, t + 0.45);
    const ng = this.env();
    this.decay(ng, t, 0.003, 0.7 * level, 0.55);
    this.noise(t, 0.6).connect(lpn);
    lpn.connect(ng);
    this.out(ng, pan * 0.7, 0.5);

    hub.duck(0.2 + 0.2 * size, 0.7);
    if (crowded) return; // many bursts at once: keep the bang, skip the fine detail so phones never struggle

    // 3. crackle: a shower of tiny pops that thins out over about a second (one chain, many grains)
    const grains = Math.round(12 + 26 * size);
    const cLen = rand(0.75, 1.15);
    const bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 2.2;
    const kg = this.env();
    kg.gain.setValueAtTime(0.0001, t);
    const t0 = t + 0.09;
    for (let i = 0; i < grains; i++) {
      const p = Math.pow(Math.random(), 1.7); // more grains early, fewer later
      const gt = t0 + p * cLen;
      bp.frequency.setValueAtTime(rand(2600, 7200), gt - 0.002);
      const peak = rand(0.12, 0.34) * (1 - p * 0.65) * level;
      kg.gain.setValueAtTime(0.0001, gt);
      kg.gain.linearRampToValueAtTime(peak, gt + 0.0012);
      kg.gain.exponentialRampToValueAtTime(0.0001, gt + rand(0.006, 0.016));
    }
    this.noise(t0, cLen + 0.1).connect(bp);
    bp.connect(kg);
    this.out(kg, pan + rand(-0.3, 0.3), 0.3);

    // 4. glitter: a few quick high pings as the sparks twinkle
    const pings = Math.round(2 + 4 * size);
    const gl = this.osc('sine', 3000, t + 0.15, t + 1.3);
    const gg = this.env();
    gg.gain.setValueAtTime(0.0001, t);
    for (let i = 0; i < pings; i++) {
      const gt = t + 0.15 + Math.pow(Math.random(), 1.3) * 0.9;
      gl.frequency.setValueAtTime(rand(3200, 6400), gt - 0.002);
      gg.gain.setValueAtTime(0.0001, gt);
      gg.gain.linearRampToValueAtTime(0.06 * level, gt + 0.002);
      gg.gain.exponentialRampToValueAtTime(0.0001, gt + 0.07);
    }
    gl.connect(gg);
    this.out(gg, pan + rand(-0.4, 0.4), 0.5);
  }

  /* --------------------------------------------------------------- other */

  /** Confetti cannons: two pops, paper flutter, and a bright little run of bells. */
  confetti() {
    if (!hub.audible()) return;
    const c = this.ctx;
    const t = c.currentTime + 0.005;
    [-0.6, 0.6].forEach((pan, i) => {
      const pt = t + i * 0.07;
      const bp = c.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1000;
      bp.Q.value = 1.1;
      const ng = this.env();
      this.decay(ng, pt, 0.001, 0.3, 0.06);
      this.noise(pt, 0.1).connect(bp);
      bp.connect(ng);
      this.out(ng, pan, 0.35);
      const o = this.osc('sine', 340, pt, pt + 0.2);
      o.frequency.setValueAtTime(340, pt);
      o.frequency.exponentialRampToValueAtTime(110, pt + 0.09);
      const og = this.env();
      this.decay(og, pt, 0.002, 0.42, 0.1);
      o.connect(og);
      this.out(og, pan, 0.2);
    });
    // paper flutter
    const hp = c.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 4500;
    const fg = this.env();
    fg.gain.setValueAtTime(0.0001, t);
    for (let i = 0; i < 26; i++) {
      const ft = t + 0.12 + Math.pow(Math.random(), 1.4) * 0.9;
      fg.gain.setValueAtTime(0.0001, ft);
      fg.gain.linearRampToValueAtTime(rand(0.02, 0.06), ft + 0.004);
      fg.gain.exponentialRampToValueAtTime(0.0001, ft + rand(0.02, 0.05));
    }
    this.noise(t, 1.1).connect(hp);
    hp.connect(fg);
    this.out(fg, 0, 0.3);
    // celebratory bells (G major arpeggio)
    [784, 988, 1175, 1568].forEach((f, i) => this.bellPing(f, t + 0.14 + i * 0.075, 0.06, (i - 1.5) * 0.25, 0.65));
    hub.duck(0.15, 0.5);
  }

  /** Soft paper-like whoosh when the page changes. dir: 1 = forward, -1 = back. */
  pageTurn(dir: 1 | -1 = 1) {
    if (!hub.audible()) return;
    const now = hub.ctx!.currentTime;
    if (now - this.lastPage < 0.12) return; // fast tapping should not stack whooshes
    this.lastPage = now;
    const c = this.ctx;
    const t = now + 0.005;
    const bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 1.3;
    bp.frequency.setValueAtTime(dir > 0 ? 380 : 1800, t);
    bp.frequency.exponentialRampToValueAtTime(dir > 0 ? 1900 : 380, t + 0.3);
    const g = this.env();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.12, t + 0.09);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
    this.noise(t, 0.34).connect(bp);
    bp.connect(g);
    this.out(g, dir * 0.25, 0.18);
    this.bellPing(dir > 0 ? 1318 : 1047, t + 0.1, 0.022, dir * 0.3, 0.5);
  }

  /** Two-note bell: used for the main "open / start" button. */
  chime() {
    if (!hub.audible()) return;
    const t = this.ctx.currentTime + 0.005;
    this.bellPing(784, t, 0.07, -0.15, 0.7);
    this.bellPing(1175, t + 0.1, 0.06, 0.15, 0.7);
  }

  /** Tiny soft tick for small buttons. */
  tap() {
    if (!hub.audible()) return;
    const t = this.ctx.currentTime + 0.003;
    const o = this.osc('sine', 1000, t, t + 0.08);
    o.frequency.setValueAtTime(1000, t);
    o.frequency.exponentialRampToValueAtTime(640, t + 0.05);
    const g = this.env();
    this.decay(g, t, 0.002, 0.06, 0.05);
    o.connect(g);
    this.out(g, 0, 0.1);
  }
}

export const sfx = new Sfx();

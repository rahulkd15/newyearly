/**
 * Original background music, composed in code and played live with the Web Audio API.
 * No audio files are used, so there is nothing to download and no licensing to worry about.
 * Playback only ever starts from an explicit tap by the visitor.
 *
 * Each track is a short song (8 bars that loop) with its own instruments:
 * piano, bells, electric piano, strings, pads, bass and soft drums, all sent through a shared room reverb.
 */
import { useSyncExternalStore } from 'react';
import { hub } from './audio';

export interface TrackDef {
  id: string;
  name: string;
  mood: string;
  bpm: number;
}

/** Order = the order shown in the editor. The first three ids existed before and keep working in saved greetings. */
export const TRACKS: TrackDef[] = [
  { id: 'bells', name: 'Gentle Bells', mood: 'Soft music-box bells over warm pads', bpm: 84 },
  { id: 'midnight', name: 'Midnight Glow', mood: 'Warm, slow & cinematic', bpm: 62 },
  { id: 'sparkle', name: 'Sparkle Party', mood: 'Bright, upbeat & danceable', bpm: 118 },
  { id: 'countdown', name: 'New Year Countdown', mood: 'Big, uplifting pop energy', bpm: 124 },
  { id: 'lofi', name: 'Cozy Lo-Fi', mood: 'Chill beats, warm keys, vinyl feel', bpm: 76 },
  { id: 'piano', name: 'Heartfelt Piano', mood: 'Emotional piano with soft strings', bpm: 68 },
  { id: 'dreamy', name: 'Dreamy Stars', mood: 'Airy, floating & peaceful', bpm: 60 },
  { id: 'royal', name: 'Royal Celebration', mood: 'Grand strings, timpani & horns', bpm: 96 },
];
export const TRACK_IDS = TRACKS.map((t) => t.id);

const midi = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
const toMidi = (f: number) => 69 + 12 * Math.log2(f / 440);
/** Moves a note by whole octaves into [lo, hi]. */
const fold = (n: number, lo: number, hi: number) => {
  while (n < lo) n += 12;
  while (n > hi) n -= 12;
  return n;
};

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ====================================================================== instruments */
export class Synth {
  constructor(
    private ctx: BaseAudioContext,
    private out: AudioNode,
    private wetIn: AudioNode,
    private noise: AudioBuffer,
  ) {}

  private wetBuses = new Map<number, GainNode>();

  /** One shared send per reverb amount (much lighter than a send per note). */
  private wetFor(level: number) {
    const key = Math.round(level * 20) / 20;
    let g = this.wetBuses.get(key);
    if (!g) {
      g = this.ctx.createGain();
      g.gain.value = key;
      g.connect(this.wetIn);
      this.wetBuses.set(key, g);
    }
    return g;
  }

  /** Sends a finished voice to the speakers and (a little or a lot) into the room reverb. */
  private send(node: AudioNode, wet: number) {
    node.connect(this.out);
    if (wet >= 0.025) node.connect(this.wetFor(wet));
  }

  /** Quick attack, exponential decay. */
  private ad(g: GainNode, t: number, attack: number, peak: number, decay: number) {
    g.gain.value = 0; // silent until the envelope starts (a gain defaults to 1, which clicks)
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(Math.max(peak, 0.0002), t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + Math.max(decay, 0.02));
  }

  private noiseSrc(t: number, dur: number) {
    const s = this.ctx.createBufferSource();
    s.buffer = this.noise;
    s.start(t, Math.random() * 1.8);
    s.stop(t + dur + 0.02);
    return s;
  }

  private osc(type: OscillatorType, freq: number, t: number, end: number, detune = 0) {
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    if (detune) o.detune.value = detune;
    o.start(t);
    o.stop(end);
    return o;
  }

  /* ---- tonal ---- */

  /** Warm sustained chord (detuned saws through a slowly opening filter). */
  pad(notes: number[], t: number, dur: number, vol: number, bright = 1300, wet = 0.5) {
    const c = this.ctx;
    const a = Math.min(dur * 0.4, 1.4);
    const r = Math.min(dur * 0.4, 1.3);
    const f = c.createBiquadFilter();
    f.type = 'lowpass';
    f.Q.value = 0.6;
    f.frequency.setValueAtTime(bright * 0.4, t);
    f.frequency.linearRampToValueAtTime(bright, t + a);
    f.frequency.linearRampToValueAtTime(bright * 0.55, t + dur);
    const g = c.createGain();
    g.gain.value = 0; // silent until the envelope starts (a gain defaults to 1, which clicks)
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + a);
    g.gain.setValueAtTime(vol, t + dur - r);
    g.gain.linearRampToValueAtTime(0.0001, t + dur);
    const pre = c.createGain();
    pre.gain.value = 1 / (notes.length * 1.4);
    for (const n of notes) for (const d of [-7, 7]) this.osc('sawtooth', midi(n < 50 ? fold(n, 50, 61) : n), t, t + dur + 0.05, d).connect(pre);
    pre.connect(f);
    f.connect(g);
    this.send(g, wet);
  }

  /** String ensemble: three detuned saws per note with a gentle vibrato. */
  strings(notes: number[], t: number, dur: number, vol: number, wet = 0.55) {
    const c = this.ctx;
    const a = Math.min(dur * 0.35, 0.9);
    const r = Math.min(dur * 0.35, 0.9);
    const lfo = c.createOscillator();
    lfo.frequency.value = 5.1;
    const lfoAmt = c.createGain();
    lfoAmt.gain.value = 7;
    lfo.connect(lfoAmt);
    lfo.start(t);
    lfo.stop(t + dur + 0.05);
    const f = c.createBiquadFilter();
    f.type = 'lowpass';
    f.Q.value = 0.5;
    f.frequency.setValueAtTime(900, t);
    f.frequency.linearRampToValueAtTime(2400, t + a);
    const g = c.createGain();
    g.gain.value = 0; // silent until the envelope starts (a gain defaults to 1, which clicks)
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + a);
    g.gain.setValueAtTime(vol, t + dur - r);
    g.gain.linearRampToValueAtTime(0.0001, t + dur);
    const pre = c.createGain();
    pre.gain.value = 1 / (notes.length * 1.25);
    for (const n of notes)
      for (const d of [-10, 10]) {
        const o = this.osc('sawtooth', midi(n < 50 ? fold(n, 50, 61) : n), t, t + dur + 0.05, d);
        lfoAmt.connect(o.detune);
        o.connect(pre);
      }
    pre.connect(f);
    f.connect(g);
    this.send(g, wet);
  }

  /** Soft plucked synth (harp-like): the filter closes quickly after the attack. */
  pluck(freq: number, t: number, dur: number, vol: number, wet = 0.35) {
    const c = this.ctx;
    const f = c.createBiquadFilter();
    f.type = 'lowpass';
    f.Q.value = 1.2;
    f.frequency.setValueAtTime(Math.min(freq * 9, 9000), t);
    f.frequency.exponentialRampToValueAtTime(Math.max(freq * 1.6, 300), t + 0.28);
    const g = c.createGain();
    this.ad(g, t, 0.004, vol, dur);
    const mix = c.createGain();
    mix.gain.value = 0.7;
    this.osc('triangle', freq, t, t + dur + 0.1).connect(mix);
    const saw = c.createGain();
    saw.gain.value = 0.28;
    this.osc('sawtooth', freq, t, t + dur + 0.1, 5).connect(saw);
    saw.connect(mix);
    mix.connect(f);
    f.connect(g);
    this.send(g, wet);
  }

  /** Bell / music-box using FM synthesis: a bright strike that settles into a pure ring. */
  bell(freq: number, t: number, dur: number, vol: number, o: { ratio?: number; index?: number; wet?: number } = {}) {
    const c = this.ctx;
    const ratio = o.ratio ?? 3.5;
    const index = o.index ?? 2.2;
    const car = this.osc('sine', freq, t, t + dur + 0.1);
    const mod = this.osc('sine', freq * ratio, t, t + dur + 0.1);
    const mg = c.createGain();
    mg.gain.setValueAtTime(index * freq, t);
    mg.gain.exponentialRampToValueAtTime(Math.max(index * freq * 0.03, 1), t + dur * 0.6);
    mod.connect(mg);
    mg.connect(car.frequency);
    const shimmer = this.osc('sine', freq * 2, t, t + dur * 0.5);
    const sg = c.createGain();
    this.ad(sg, t, 0.003, vol * 0.18, dur * 0.35);
    shimmer.connect(sg);
    const g = c.createGain();
    this.ad(g, t, 0.003, vol, dur);
    car.connect(g);
    this.send(g, o.wet ?? 0.55);
    this.send(sg, o.wet ?? 0.55);
  }

  /** Electric piano (Rhodes-like): soft FM tone with a short bell "tine" on the attack. */
  epiano(freq: number, t: number, dur: number, vol: number, wet = 0.3) {
    const c = this.ctx;
    const end = t + dur + 0.1;
    const car = this.osc('sine', freq, t, end);
    const mod = this.osc('sine', freq, t, end);
    const mg = c.createGain();
    mg.gain.setValueAtTime(freq * 1.5, t);
    mg.gain.exponentialRampToValueAtTime(freq * 0.22, t + 0.55);
    mod.connect(mg);
    mg.connect(car.frequency);
    const tine = this.osc('sine', freq * 14, t, t + 0.12);
    const tg = c.createGain();
    this.ad(tg, t, 0.002, vol * 0.1, 0.07);
    tine.connect(tg);
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 3400;
    const g = c.createGain();
    this.ad(g, t, 0.004, vol, dur * 0.95);
    car.connect(lp);
    lp.connect(g);
    tg.connect(lp);
    this.send(g, wet);
  }

  /** Soft felt piano: a few decaying harmonics plus a quiet hammer thud. */
  piano(freq: number, t: number, dur: number, vol: number, wet = 0.4) {
    const c = this.ctx;
    const m = 69 + 12 * Math.log2(freq / 440);
    const base = Math.min(3.6, Math.max(0.9, 3 - (m - 60) * 0.035)) * Math.min(1.6, dur / 2.2 + 0.5);
    const amps = [1, 0.5, 0.28, 0.15];
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = Math.min(7000, freq * 9);
    lp.Q.value = 0.4;
    const out = c.createGain();
    out.gain.value = 1;
    amps.forEach((a, i) => {
      const h = i + 1;
      const fr = freq * h * Math.sqrt(1 + 0.0004 * h * h);
      if (fr > 9000) return;
      const o = this.osc('sine', fr, t, t + base / (h * 0.55) + 0.2);
      const g = c.createGain();
      this.ad(g, t, 0.003, vol * a, base / Math.pow(h, 0.65));
      o.connect(g);
      g.connect(lp);
    });
    lp.connect(out);
    const th = c.createBiquadFilter();
    th.type = 'bandpass';
    th.frequency.value = Math.min(2600, freq * 5);
    th.Q.value = 0.8;
    const tg = c.createGain();
    this.ad(tg, t, 0.002, vol * 0.22, 0.03);
    this.noiseSrc(t, 0.05).connect(th);
    th.connect(tg);
    tg.connect(out);
    this.send(out, wet);
  }

  /** Bright, wide lead (three detuned saws). */
  lead(freq: number, t: number, dur: number, vol: number, wet = 0.3) {
    const c = this.ctx;
    const end = t + dur + 0.15;
    const f = c.createBiquadFilter();
    f.type = 'lowpass';
    f.Q.value = 1;
    f.frequency.setValueAtTime(4200, t);
    f.frequency.exponentialRampToValueAtTime(2000, t + Math.min(dur, 0.6));
    const g = c.createGain();
    g.gain.value = 0; // silent until the envelope starts (a gain defaults to 1, which clicks)
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.012);
    g.gain.setValueAtTime(vol * 0.75, t + Math.max(0.02, dur - 0.06));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.12);
    const pre = c.createGain();
    pre.gain.value = 0.5;
    for (const d of [-11, 11]) this.osc('sawtooth', freq, t, end, d).connect(pre);
    pre.connect(f);
    f.connect(g);
    this.send(g, wet);
  }

  /** Warm brass swell (royal / festive). */
  horn(freq: number, t: number, dur: number, vol: number, wet = 0.45) {
    const c = this.ctx;
    const end = t + dur + 0.2;
    const f = c.createBiquadFilter();
    f.type = 'lowpass';
    f.Q.value = 0.9;
    f.frequency.setValueAtTime(450, t);
    f.frequency.linearRampToValueAtTime(2300, t + 0.14);
    f.frequency.linearRampToValueAtTime(1500, t + dur);
    const g = c.createGain();
    g.gain.value = 0; // silent until the envelope starts (a gain defaults to 1, which clicks)
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.07);
    g.gain.setValueAtTime(vol * 0.85, t + Math.max(0.08, dur - 0.1));
    g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.12);
    const pre = c.createGain();
    pre.gain.value = 0.5;
    this.osc('sawtooth', freq, t, end, -4).connect(pre);
    this.osc('sawtooth', freq, t, end, 4).connect(pre);
    pre.connect(f);
    f.connect(g);
    this.send(g, wet);
  }

  /** Round bass. */
  bass(freq: number, t: number, dur: number, vol: number) {
    const c = this.ctx;
    const f = midi(fold(toMidi(freq), 40, 52)); // E2..E3: the harmonics below stay audible on phone speakers
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(900, t);
    lp.frequency.exponentialRampToValueAtTime(380, t + Math.min(dur, 0.35));
    const g = c.createGain();
    this.ad(g, t, 0.012, vol, dur);
    const body = c.createGain();
    body.gain.value = 0.7;
    const bite = c.createGain();
    bite.gain.value = 0.38;
    this.osc('sine', f, t, t + dur + 0.1).connect(body);
    this.osc('sawtooth', f, t, t + dur + 0.1).connect(bite);
    body.connect(lp);
    bite.connect(lp);
    lp.connect(g);
    this.send(g, 0.05);
  }

  /** Long, quiet tone (drones, sub notes). */
  drone(freq: number, t: number, dur: number, vol: number, wet = 0.5) {
    freq = midi(fold(toMidi(freq), 48, 59));
    const g = this.ctx.createGain();
    const a = Math.min(dur * 0.4, 1.5);
    g.gain.value = 0; // silent until the envelope starts (a gain defaults to 1, which clicks)
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + a);
    g.gain.setValueAtTime(vol, t + dur - a);
    g.gain.linearRampToValueAtTime(0.0001, t + dur);
    this.osc('sine', freq, t, t + dur + 0.05).connect(g);
    this.send(g, wet);
  }

  /* ---- drums & noise ---- */

  kick(t: number, vol: number) {
    const c = this.ctx;
    const o = this.osc('sine', 170, t, t + 0.4);
    o.frequency.setValueAtTime(170, t);
    o.frequency.exponentialRampToValueAtTime(52, t + 0.1);
    const g = c.createGain();
    this.ad(g, t, 0.002, vol, 0.26);
    o.connect(g);
    const knock = this.osc('triangle', 110, t, t + 0.12);
    const kg = c.createGain();
    this.ad(kg, t, 0.002, vol * 0.35, 0.07);
    knock.connect(kg);
    this.send(kg, 0);
    const bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 3200;
    const cg = c.createGain();
    this.ad(cg, t, 0.001, vol * 0.18, 0.012);
    this.noiseSrc(t, 0.03).connect(bp);
    bp.connect(cg);
    this.send(g, 0.04);
    this.send(cg, 0);
  }

  snare(t: number, vol: number, wet = 0.25) {
    const c = this.ctx;
    const bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1900;
    bp.Q.value = 0.8;
    const g = c.createGain();
    this.ad(g, t, 0.001, vol, 0.15);
    this.noiseSrc(t, 0.2).connect(bp);
    bp.connect(g);
    const o = this.osc('sine', 195, t, t + 0.12);
    const og = c.createGain();
    this.ad(og, t, 0.001, vol * 0.5, 0.07);
    o.connect(og);
    this.send(g, wet);
    this.send(og, 0);
  }

  clap(t: number, vol: number, wet = 0.4) {
    const c = this.ctx;
    const bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1500;
    bp.Q.value = 1.1;
    const g = c.createGain();
    const times = [0, 0.011, 0.024];
    g.gain.value = 0; // silent until the envelope starts (a gain defaults to 1, which clicks)
    g.gain.setValueAtTime(0.0001, t);
    times.forEach((d, i) => {
      g.gain.linearRampToValueAtTime(vol, t + d + 0.001);
      g.gain.exponentialRampToValueAtTime(vol * 0.25, t + d + 0.009);
      if (i === times.length - 1) g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.17);
    });
    this.noiseSrc(t, 0.25).connect(bp);
    bp.connect(g);
    this.send(g, wet);
  }

  hat(t: number, vol: number, open = false) {
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 7500;
    const g = this.ctx.createGain();
    this.ad(g, t, 0.001, vol * 1.6, open ? 0.17 : 0.034);
    this.noiseSrc(t, open ? 0.22 : 0.06).connect(hp);
    hp.connect(g);
    this.send(g, 0);
  }

  shaker(t: number, vol: number) {
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 6200;
    bp.Q.value = 0.9;
    const g = this.ctx.createGain();
    g.gain.value = 0; // silent until the envelope starts (a gain defaults to 1, which clicks)
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol * 1.6, t + 0.018);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    this.noiseSrc(t, 0.12).connect(bp);
    bp.connect(g);
    this.send(g, 0.05);
  }

  timpani(freq: number, t: number, vol: number) {
    freq = midi(fold(toMidi(freq), 43, 55));
    const c = this.ctx;
    const o = this.osc('sine', freq * 1.18, t, t + 1.4);
    o.frequency.setValueAtTime(freq * 1.18, t);
    o.frequency.exponentialRampToValueAtTime(freq, t + 0.09);
    const g = c.createGain();
    this.ad(g, t, 0.004, vol, 1.1);
    o.connect(g);
    const o2 = this.osc('sine', freq * 1.5, t, t + 0.8);
    const g2 = c.createGain();
    this.ad(g2, t, 0.004, vol * 0.3, 0.5);
    o2.connect(g2);
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 500;
    const ng = c.createGain();
    this.ad(ng, t, 0.003, vol * 0.5, 0.07);
    this.noiseSrc(t, 0.1).connect(lp);
    lp.connect(ng);
    this.send(g, 0.45);
    this.send(g2, 0.45);
    this.send(ng, 0.2);
  }

  /** Rising noise sweep that builds tension before a new section. */
  riser(t: number, dur: number, vol: number) {
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 2.5;
    bp.frequency.setValueAtTime(350, t);
    bp.frequency.exponentialRampToValueAtTime(6500, t + dur);
    const g = this.ctx.createGain();
    g.gain.value = 0; // silent until the envelope starts (a gain defaults to 1, which clicks)
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + dur * 0.96);
    g.gain.linearRampToValueAtTime(0.0001, t + dur);
    this.noiseSrc(t, dur).connect(bp);
    bp.connect(g);
    this.send(g, 0.3);
  }

  /** A tiny vinyl-like click. */
  tick(t: number, vol: number) {
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 2200;
    const g = this.ctx.createGain();
    this.ad(g, t, 0.0005, vol, 0.006);
    this.noiseSrc(t, 0.02).connect(hp);
    hp.connect(g);
    this.send(g, 0);
  }
}

/* ================================================================ melody generator */
interface Note {
  s: number; // start, in eighth notes from the beginning of the bar
  n: number; // midi note
  d: number; // length in eighth notes
}

/** Rhythm shapes for one 4/4 bar, as [start, length] in eighth notes. */
const RH: number[][][] = [
  [[0, 2], [2, 1], [3, 1], [4, 2], [6, 2]],
  [[0, 1], [1, 1], [2, 2], [4, 1], [5, 1], [6, 2]],
  [[0, 3], [3, 1], [4, 4]],
  [[0, 2], [2, 2], [4, 2], [6, 2]],
  [[0, 4], [4, 4]],
  [[1, 1], [2, 1], [3, 2], [5, 1], [6, 2]],
  [[0, 1.5], [1.5, 0.5], [2, 2], [4, 1.5], [5.5, 0.5], [6, 2]],
  [[2, 2], [4, 2], [6, 2]],
];

const MAJ = [0, 2, 4, 5, 7, 9, 11];
const MIN = [0, 2, 3, 5, 7, 8, 10];
const PENT = [0, 2, 4, 7, 9];

/** Builds a melody that follows the chords: stepwise motion, landing on chord tones on the strong beats. */
function melodyFor(seed: number, chords: number[][], scale: number[], lo: number, hi: number, plan: number[]): Note[][] {
  const r = rng(seed);
  const pool: number[] = [];
  for (let m = lo; m <= hi; m++) if (scale.includes(((m % 12) + 12) % 12)) pool.push(m);
  const nearestIdx = (x: number) => pool.reduce((best, p, i) => (Math.abs(p - x) < Math.abs(pool[best] - x) ? i : best), 0);
  let prev = pool[Math.floor(pool.length / 2)];
  return chords.map((ch, bar) => {
    const tones = ch.map((n) => ((n % 12) + 12) % 12);
    const rhythm = RH[plan[bar % plan.length] % RH.length];
    const last = bar === chords.length - 1;
    return rhythm.map(([s, d], i) => {
      const choices = [-2, -1, -1, 0, 1, 1, 2, 3, -3];
      let idx = nearestIdx(prev) + choices[Math.floor(r() * choices.length)];
      idx = Math.max(0, Math.min(pool.length - 1, idx));
      let n = pool[idx];
      const strong = s % 4 === 0 || (last && i === rhythm.length - 1);
      if (strong) {
        const ct = pool.filter((p) => tones.includes(((p % 12) + 12) % 12));
        if (ct.length) n = ct.reduce((a, b) => (Math.abs(b - n) < Math.abs(a - n) ? b : a));
      }
      prev = n;
      return { s, n, d };
    });
  });
}

/* ========================================================================== songs */
interface BarCtx {
  /** bar number inside the 8-bar loop (0-7) */
  b: number;
  /** how many times the loop has already played */
  loop: number;
  /** start time of this bar (seconds) */
  t: number;
  /** length of one eighth note (seconds) */
  e: number;
  chord: number[];
  mel: Note[];
}
interface Song {
  chords: number[][];
  melody: Note[][];
  /** loudness trim so every track sits at the same perceived volume */
  gain: number;
  play: (S: Synth, c: BarCtx) => void;
}

const human = (amount = 0.011) => (Math.random() - 0.5) * amount;

const SONGS: Record<string, () => Song> = {
  /* 1 - Gentle Bells: C major, music-box arpeggios over warm pads */
  bells: () => {
    const chords = [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65], [60, 64, 67, 71], [52, 55, 59, 62], [53, 57, 60, 64], [55, 59, 62, 65]];
    return {
      chords,
      melody: melodyFor(11, chords, MAJ, 72, 88, [4, 2, 4, 3]),
      gain: 1.03,
      play: (S, { b, loop, t, e, chord, mel }) => {
        S.pad(chord.map((n) => n - 12), t, e * 8 + 0.5, 0.05, 1000, 0.6);
        const order = [0, 1, 2, 3, 2, 1, 3, 2];
        order.forEach((o, k) => S.bell(midi(chord[o] + 12), t + k * e + human(0.006), 1.7, k % 4 === 0 ? 0.06 : 0.04, { ratio: 3.5, index: 1.4, wet: 0.6 }));
        mel.forEach((m) => S.bell(midi(m.n), t + m.s * e, Math.max(1.2, m.d * e * 1.2), 0.085, { ratio: 3.51, index: 1.8, wet: 0.7 }));
        S.bass(midi(chord[0] - 24), t, e * 4, 0.1);
        if (loop > 0) S.bass(midi(chord[0] - 17), t + e * 4, e * 4, 0.07);
        if (b === 7) [0, 4, 7, 12].forEach((iv, i) => S.bell(midi(84 + iv), t + e * 4 + i * e * 0.5, 1.4, 0.04, { wet: 0.8 }));
      },
    };
  },

  /* 2 - Midnight Glow: A minor, slow and cinematic */
  midnight: () => {
    const chords = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 59, 64], [55, 59, 62, 64], [57, 60, 64, 67], [53, 57, 60, 64], [50, 57, 60, 65], [52, 56, 59, 62]];
    return {
      chords,
      melody: melodyFor(23, chords, MIN, 69, 84, [4, 2, 4, 7]),
      gain: 0.95,
      play: (S, { b, loop, t, e, chord, mel }) => {
        S.strings(chord, t, e * 8 + 0.7, 0.07, 0.6);
        S.bass(midi(chord[0] - 12), t, e * 5, 0.13);
        [0, 2, 4, 6].forEach((k, i) => S.piano(midi(chord[[0, 2, 1, 3][i]] + (i % 2 ? 12 : 0)), t + k * e + human(), 2.4, 0.06, 0.5));
        mel.forEach((m) => S.piano(midi(m.n), t + m.s * e + human(), Math.max(1.4, m.d * e), 0.085, 0.55));
        if (loop > 0) S.timpani(midi(chord[0] - 24), t, 0.18);
        if (b === 0 && loop > 0) S.bell(midi(chord[0] + 24), t + e * 2, 3, 0.04, { wet: 0.85 });
      },
    };
  },

  /* 3 - Sparkle Party: C major, bright with light drums */
  sparkle: () => {
    const chords = [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60], [60, 64, 67], [55, 59, 62], [53, 57, 60], [55, 59, 62, 65]];
    return {
      chords,
      melody: melodyFor(37, chords, MAJ, 72, 91, [0, 1, 0, 6]),
      gain: 1.07,
      play: (S, { b, loop, t, e, chord, mel }) => {
        const beat = loop > 0 || b >= 2;
        if (beat) {
          [0, 4].forEach((k) => S.kick(t + k * e, 0.36));
          [2, 6].forEach((k) => S.clap(t + k * e, 0.1));
          for (let k = 0; k < 8; k++) S.hat(t + k * e, k % 2 ? 0.05 : 0.024, false);
        } else {
          for (let k = 0; k < 8; k++) S.shaker(t + k * e, 0.025);
        }
        [0, 3, 4, 6].forEach((k) => S.bass(midi(chord[0] - 24 + (k === 6 ? 7 : 0)), t + k * e, e * 1.6, 0.085));
        [0, 3, 6].forEach((k) => chord.slice(0, 3).forEach((n) => S.pluck(midi(n + 12), t + k * e, e * 1.4, 0.055)));
        mel.forEach((m) => S.bell(midi(m.n), t + m.s * e, Math.max(0.8, m.d * e * 1.1), 0.095, { ratio: 3.5, index: 1.2, wet: 0.45 }));
        if (b === 7) S.riser(t + e * 4, e * 4, 0.04);
      },
    };
  },

  /* 4 - New Year Countdown: G major, driving pop */
  countdown: () => {
    const chords = [[55, 59, 62, 67], [57, 62, 66, 69], [59, 64, 67, 71], [55, 60, 64, 67], [55, 59, 62, 67], [57, 62, 66, 69], [55, 60, 64, 67], [57, 62, 66, 69]];
    return {
      chords,
      melody: melodyFor(41, chords, MAJ, 71, 93, [6, 0, 1, 5]),
      gain: 1.08,
      play: (S, { b, loop, t, e, chord, mel }) => {
        S.strings(chord, t, e * 8 + 0.3, 0.065, 0.4);
        if (loop > 0 || b >= 2) {
          [0, 2, 4, 6].forEach((k) => S.kick(t + k * e, 0.4));
          [2, 6].forEach((k) => S.clap(t + k * e, 0.11));
          [1, 3, 5, 7].forEach((k) => S.hat(t + k * e, 0.05, true));
        }
        for (let k = 0; k < 8; k++) S.bass(midi(chord[0] - 24 + (k % 2 ? 12 : 0)), t + k * e, e * 0.9, 0.075 * (k % 2 ? 0.7 : 1));
        [0, 3, 6].forEach((k) => chord.slice(0, 3).forEach((n) => S.pluck(midi(n + 12), t + k * e, e * 1.3, 0.05)));
        mel.forEach((m) => S.lead(midi(m.n), t + m.s * e, Math.max(0.2, m.d * e * 0.92), 0.07));
        if (b === 7) S.riser(t, e * 8, 0.045);
        if (b === 0 && loop > 0) S.bell(midi(chord[0] + 36), t, 2.5, 0.05, { wet: 0.8 });
      },
    };
  },

  /* 5 - Cozy Lo-Fi: warm keys, swung beat, vinyl crackle */
  lofi: () => {
    const chords = [[50, 57, 60, 64], [55, 59, 62, 64], [52, 55, 59, 62], [52, 55, 60, 64], [52, 57, 60, 64], [52, 55, 59, 62], [50, 57, 60, 64], [55, 59, 62, 65]];
    return {
      chords,
      melody: melodyFor(53, chords, PENT, 69, 86, [4, 5, 7, 4]),
      gain: 1.28,
      play: (S, { b, loop, t, e, chord, mel }) => {
        const at = (k: number) => t + k * e + (Math.floor(k) % 2 ? e * 0.3 : 0) + human(0.012); // swing: late off-beats
        [0, 3, 5.5].forEach((k, i) => chord.slice(0, i === 0 ? 4 : 3).forEach((n, j) => S.epiano(midi(n), at(k) + j * 0.008, i === 0 ? e * 3.5 : e * 1.8, i === 0 ? 0.11 : 0.075, 0.35)));
        [0, 4.5].forEach((k, i) => S.bass(midi(chord[0] - 24 + (i ? 7 : 0)), at(k), e * 3, 0.07));
        S.kick(t, 0.2);
        S.kick(t + e * 4.7, 0.15);
        [2, 6].forEach((k) => S.snare(t + k * e + 0.008, 0.07, 0.3));
        for (let k = 0; k < 8; k++) S.hat(at(k), k % 2 ? 0.014 : 0.026, false);
        if (loop > 0 || b > 1) mel.forEach((m) => S.epiano(midi(m.n), at(m.s), Math.max(0.9, m.d * e), 0.11, 0.5));
        for (let i = 0; i < 2; i++) S.tick(t + Math.random() * e * 8, 0.012 + Math.random() * 0.02);
        if (b === 0) S.pad(chord.map((n) => n - 12), t, e * 16, 0.025, 700, 0.6);
      },
    };
  },

  /* 6 - Heartfelt Piano: D major, emotional */
  piano: () => {
    const chords = [[50, 54, 57, 62], [49, 52, 57, 61], [47, 54, 59, 62], [43, 55, 59, 62], [50, 54, 57, 62], [45, 52, 57, 61], [47, 54, 59, 62], [43, 55, 59, 64]];
    return {
      chords,
      melody: melodyFor(67, chords, MAJ, 69, 86, [4, 2, 4, 0]),
      gain: 0.84,
      play: (S, { b, loop, t, e, chord, mel }) => {
        const bass = chord[0] < 50 ? chord[0] : chord[0] - 12;
        S.piano(midi(bass), t + human(0.01), 3.5, 0.1, 0.35);
        [1, 2, 3, 2, 1, 3, 2, 3].forEach((o, k) => {
          if (k === 0) return;
          S.piano(midi(chord[o]), t + k * e + human(0.014), 2.2, k % 4 === 0 ? 0.07 : 0.05, 0.4);
        });
        mel.forEach((m) => S.piano(midi(m.n), t + m.s * e + human(0.01), Math.max(1.4, m.d * e), 0.09, 0.5));
        if (loop > 0 || b >= 4) S.strings(chord, t, e * 8 + 0.8, 0.045, 0.6);
        if (b === 0 && loop > 0) S.strings([bass], t, e * 16, 0.05, 0.5);
      },
    };
  },

  /* 7 - Dreamy Stars: F, airy and floating */
  dreamy: () => {
    const chords = [[53, 57, 60, 64], [50, 57, 60, 64], [58, 62, 65, 69], [48, 55, 62, 64], [53, 57, 60, 64], [50, 57, 60, 65], [58, 62, 65, 69], [55, 60, 62, 64]];
    return {
      chords,
      melody: melodyFor(71, chords, PENT.map((p) => (p + 5) % 12), 79, 96, [7, 4, 7, 4]),
      gain: 0.97,
      play: (S, { b, loop, t, e, chord, mel }) => {
        S.pad(chord, t, e * 8 + 1.2, 0.05, 1700 + (b % 4) * 150, 0.75);
        S.drone(midi(chord[0] - 12), t, e * 8 + 0.8, 0.03, 0.4);
        const r = rng(900 + b * 13 + loop * 101);
        for (let k = 0; k < 8; k++)
          if (r() < 0.38) S.bell(midi(chord[Math.floor(r() * chord.length)] + 24 + (r() < 0.4 ? 12 : 0)), t + k * e, 2.8, 0.05, { ratio: 2, index: 0.7, wet: 0.9 });
        mel.forEach((m) => S.bell(midi(m.n), t + m.s * e, 3, 0.07, { ratio: 3.5, index: 1, wet: 0.9 }));
        if (b === 4 && loop > 0) S.strings(chord.slice(1), t, e * 16, 0.035, 0.8);
      },
    };
  },

  /* 8 - Royal Celebration: D major, grand */
  royal: () => {
    const chords = [[50, 57, 62, 66], [45, 57, 61, 64], [47, 59, 62, 66], [42, 57, 61, 66], [43, 55, 59, 62], [50, 54, 57, 62], [43, 55, 59, 62], [45, 57, 61, 64]];
    return {
      chords,
      melody: melodyFor(83, chords, MAJ, 64, 81, [2, 3, 1, 4]),
      gain: 0.92,
      play: (S, { b, loop, t, e, chord, mel }) => {
        S.strings([...chord, chord[0] + 12], t, e * 8 + 0.6, 0.1, 0.6);
        S.timpani(midi(chord[0] - 12), t, 0.14);
        if (loop > 0) {
          S.timpani(midi(chord[0] - 12), t + e * 4, 0.09);
          [2, 6].forEach((k) => S.snare(t + k * e, 0.035, 0.35));
        }
        [0, 2, 4, 6].forEach((k) => S.bass(midi(chord[0] - 12), t + k * e, e * 1.8, 0.06));
        mel.forEach((m) => S.horn(midi(m.n), t + m.s * e, Math.max(0.35, m.d * e * 0.95), loop > 0 ? 0.085 : 0.068));
        S.bell(midi(chord[0] + 36), t, 2.4, 0.04, { wet: 0.8 });
        if (b === 7) [0, 1, 2, 3].forEach((k) => S.bell(midi(chord[k] + 36), t + e * (4 + k * 0.9), 1.6, 0.035, { wet: 0.8 }));
      },
    };
  },
};

const cache = new Map<string, Song>();
export function getSong(id: string): Song {
  const key = SONGS[id] ? id : 'bells';
  let s = cache.get(key);
  if (!s) {
    s = SONGS[key]();
    cache.set(key, s);
  }
  return s;
}

/** Schedules one bar of a track. Exported so the music can also be rendered offline for testing. */
export function scheduleBar(S: Synth, id: string, bpm: number, bar: number, t: number) {
  const song = getSong(id);
  const b = bar % song.chords.length;
  song.play(S, { b, loop: Math.floor(bar / song.chords.length), t, e: 60 / bpm / 2, chord: song.chords[b], mel: song.melody[b] });
}

/* ========================================================================== player */
export class MusicEngine {
  private timer: number | null = null;
  private session: GainNode | null = null;
  private wetSend: GainNode | null = null;
  private synth: Synth | null = null;
  private bar = 0;
  private nextTime = 0;
  private def: TrackDef = TRACKS[0];
  playing = false;
  trackId = TRACKS[0].id;
  private subs = new Set<() => void>();

  get muted() {
    return hub.state.muted;
  }

  subscribe = (fn: () => void) => {
    this.subs.add(fn);
    return () => {
      this.subs.delete(fn);
    };
  };
  snapshot = () => `${this.playing ? 1 : 0}:${this.trackId}`;
  private emit() {
    this.subs.forEach((f) => f());
  }

  private tick = () => {
    const ctx = hub.ctx;
    if (!ctx || !this.synth) return;
    if (this.nextTime < ctx.currentTime) this.nextTime = ctx.currentTime + 0.05; // tab was asleep: do not rush to catch up
    const barLen = (60 / this.def.bpm / 2) * 8;
    while (this.nextTime < ctx.currentTime + 1) {
      scheduleBar(this.synth, this.def.id, this.def.bpm, this.bar, this.nextTime);
      this.nextTime += barLen;
      this.bar++;
    }
  };

  async play(trackId: string) {
    const ctx = hub.ensure();
    await hub.resume();
    this.stopSession();
    this.def = TRACKS.find((t) => t.id === trackId) ?? TRACKS[0];
    this.trackId = this.def.id;
    const song = getSong(this.def.id);
    const session = ctx.createGain();
    const now = ctx.currentTime;
    session.gain.value = 0;
    session.gain.setValueAtTime(0.0001, now);
    session.gain.linearRampToValueAtTime(song.gain, now + 1.2);
    session.connect(hub.musicIn);
    this.session = session;
    const wetSend = ctx.createGain(); // reverb send for this play session; fades with the music
    wetSend.gain.value = 0;
    wetSend.gain.setValueAtTime(0.0001, now);
    wetSend.gain.linearRampToValueAtTime(1, now + 1.2);
    wetSend.connect(hub.reverbIn);
    this.wetSend = wetSend;
    this.synth = new Synth(ctx, session, wetSend, hub.noise);
    this.bar = 0;
    this.nextTime = now + 0.12;
    this.playing = true;
    this.tick();
    this.timer = window.setInterval(this.tick, 90);
    this.emit();
  }

  private stopSession() {
    if (this.timer) window.clearInterval(this.timer);
    this.timer = null;
    const s = this.session;
    const w = this.wetSend;
    const ctx = hub.ctx;
    this.session = null;
    this.wetSend = null;
    this.synth = null;
    if (s && ctx) {
      for (const g of [s, w]) {
        if (!g) continue;
        g.gain.cancelScheduledValues(ctx.currentTime);
        g.gain.setValueAtTime(g.gain.value, ctx.currentTime);
        g.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
        window.setTimeout(() => g.disconnect(), 700);
      }
    }
  }

  pause() {
    this.stopSession();
    if (this.playing) {
      this.playing = false;
      this.emit();
    }
  }

  setMuted(m: boolean) {
    hub.setMuted(m);
  }

  destroy() {
    this.pause();
  }
}

/** One player for the whole app, so the editor preview, the Play button and the track list never overlap. */
export const music = new MusicEngine();

export function useMusicState() {
  const snap = useSyncExternalStore(music.subscribe, music.snapshot, music.snapshot);
  const [playing, trackId] = snap.split(':');
  return { playing: playing === '1', trackId };
}

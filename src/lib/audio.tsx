/**
 * Shared Web Audio graph used by the background music AND the sound effects.
 *
 *   music ─┐
 *   sfx   ─┼─► compressor ─► safety limiter ─► master volume ─► speakers
 *   reverb ┘   (a "room" that instruments and effects can send a little of their sound into)
 *
 * Nothing here starts on its own: the audio context is only created from a visitor's tap.
 */
export interface AudioState {
  /** visitor pressed the mute button */
  muted: boolean;
  /** visitor tapped the sound / play button, so sound effects are allowed to be heard */
  optIn: boolean;
}

const MASTER_LEVEL = 0.9;

function makeNoise(ctx: BaseAudioContext): AudioBuffer {
  const len = Math.floor(ctx.sampleRate * 3);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  return buf;
}

/** A synthetic room: decaying stereo noise that gets darker towards the end, like a real hall. */
function makeImpulse(ctx: BaseAudioContext, seconds = 2.6): AudioBuffer {
  const sr = ctx.sampleRate;
  const len = Math.floor(sr * seconds);
  const buf = ctx.createBuffer(2, len, sr);
  const pre = Math.floor(sr * 0.018);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    let y = 0;
    for (let i = pre; i < len; i++) {
      const p = (i - pre) / (len - pre);
      const a = 0.85 - 0.75 * p; // one-pole low-pass that closes over time
      y += a * ((Math.random() * 2 - 1) - y);
      d[i] = y * Math.pow(1 - p, 2.6);
    }
  }
  return buf;
}

export class AudioHub {
  ctx: BaseAudioContext | null = null;
  musicIn!: GainNode;
  sfxIn!: GainNode;
  reverbIn!: GainNode;
  noise!: AudioBuffer;
  private master!: GainNode;

  state: AudioState = { muted: false, optIn: false };
  private subs = new Set<() => void>();

  subscribe = (fn: () => void) => {
    this.subs.add(fn);
    return () => {
      this.subs.delete(fn);
    };
  };
  getState = () => this.state;
  private set(patch: Partial<AudioState>) {
    this.state = { ...this.state, ...patch };
    this.subs.forEach((f) => f());
  }

  /** Creates the audio context on first use. Call this from a click / tap handler. */
  ensure(): BaseAudioContext {
    if (this.ctx) return this.ctx;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AC();
    this.attach(ctx);
    return ctx;
  }

  async resume() {
    const c = this.ctx as AudioContext | null;
    if (c && c.state === 'suspended' && typeof c.resume === 'function') await c.resume();
  }

  /** Builds the mixing chain on a given context (also used to render music offline for testing). */
  attach(ctx: BaseAudioContext) {
    this.ctx = ctx;
    this.noise = makeNoise(ctx);

    const glue = ctx.createDynamicsCompressor();
    glue.threshold.value = -18;
    glue.knee.value = 22;
    glue.ratio.value = 3;
    glue.attack.value = 0.01;
    glue.release.value = 0.22;

    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -3;
    limiter.knee.value = 0;
    limiter.ratio.value = 20;
    limiter.attack.value = 0.002;
    limiter.release.value = 0.09;

    this.master = ctx.createGain();
    this.master.gain.value = this.state.muted ? 0 : MASTER_LEVEL;
    glue.connect(limiter);
    limiter.connect(this.master);
    this.master.connect(ctx.destination);

    // Music tone shaping: no rumble, a softer low end (phone speakers cannot play it anyway) and a little air on top.
    const rumble = ctx.createBiquadFilter();
    rumble.type = 'highpass';
    rumble.frequency.value = 38;
    rumble.Q.value = 0.7;
    const lowShelf = ctx.createBiquadFilter();
    lowShelf.type = 'lowshelf';
    lowShelf.frequency.value = 160;
    lowShelf.gain.value = -4;
    const airShelf = ctx.createBiquadFilter();
    airShelf.type = 'highshelf';
    airShelf.frequency.value = 4200;
    airShelf.gain.value = 3.5;
    rumble.connect(lowShelf);
    lowShelf.connect(airShelf);
    airShelf.connect(glue);
    this.musicIn = ctx.createGain();
    this.musicIn.gain.value = 0.85;
    this.musicIn.connect(rumble);

    this.sfxIn = ctx.createGain();
    this.sfxIn.gain.value = 1;
    this.sfxIn.connect(glue);

    const room = ctx.createConvolver();
    room.buffer = makeImpulse(ctx);
    const roomLevel = ctx.createGain();
    roomLevel.gain.value = 0.7;
    this.reverbIn = ctx.createGain();
    this.reverbIn.gain.value = 1;
    this.reverbIn.connect(room);
    room.connect(roomLevel);
    roomLevel.connect(glue);
  }

  setMuted(m: boolean) {
    this.set({ muted: m });
    if (this.ctx && this.master) this.master.gain.setTargetAtTime(m ? 0 : MASTER_LEVEL, this.ctx.currentTime, 0.04);
  }

  setOptIn(v: boolean) {
    if (this.state.optIn !== v) this.set({ optIn: v });
  }

  /** True when a sound effect may be heard right now. */
  audible(): boolean {
    const c = this.ctx as AudioContext | null;
    return !!c && this.state.optIn && !this.state.muted && c.state === 'running';
  }

  /** Briefly lowers the music so a loud effect (a firework bang) stands out, like a sound engineer would. */
  duck(depth = 0.28, release = 0.7) {
    if (!this.ctx || !this.musicIn) return;
    const g = this.musicIn.gain;
    const now = this.ctx.currentTime;
    g.cancelScheduledValues(now);
    g.setValueAtTime(g.value, now);
    g.linearRampToValueAtTime(0.85 * (1 - depth), now + 0.03);
    g.setTargetAtTime(0.85, now + 0.08, release / 3);
  }
}

export const hub = new AudioHub();

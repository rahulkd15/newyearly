/**
 * Original, synthesised background music (Web Audio API). No audio files are used,
 * so there are no licensing concerns and nothing extra to download.
 * Playback only ever starts from an explicit user click.
 */
export interface TrackDef {
  id: string;
  name: string;
  mood: string;
  bpm: number;
  chords: number[][];
  pattern: number[]; // indices into chord (-1 = rest); +4 = octave up
  wave: OscillatorType;
  stepsPerChord: number;
  padGain: number;
  arpGain: number;
}

export const TRACKS: TrackDef[] = [
  {
    id: 'bells',
    name: 'Gentle Bells',
    mood: 'Soft music-box arpeggios',
    bpm: 84,
    chords: [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65]],
    pattern: [0, 1, 2, 3, 2, 1, 2, 3],
    wave: 'sine',
    stepsPerChord: 8,
    padGain: 0.035,
    arpGain: 0.11,
  },
  {
    id: 'midnight',
    name: 'Midnight Glow',
    mood: 'Warm, slow & cinematic',
    bpm: 62,
    chords: [[57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 60, 64], [55, 59, 62, 67]],
    pattern: [0, -1, 2, -1, 1, -1, 3, -1],
    wave: 'triangle',
    stepsPerChord: 8,
    padGain: 0.06,
    arpGain: 0.09,
  },
  {
    id: 'sparkle',
    name: 'Sparkle Party',
    mood: 'Bright & upbeat',
    bpm: 118,
    chords: [[60, 64, 67, 72], [55, 59, 62, 67], [57, 60, 64, 69], [53, 57, 60, 65]],
    pattern: [0, 2, 1, 6, 0, 2, 5, 3],
    wave: 'triangle',
    stepsPerChord: 8,
    padGain: 0.03,
    arpGain: 0.1,
  },
];

const midi = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

export class MusicEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private bus: GainNode | null = null;
  private timer: number | null = null;
  private step = 0;
  private nextTime = 0;
  private track: TrackDef = TRACKS[0];
  playing = false;
  muted = false;

  private ensure() {
    if (this.ctx) return;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.8;
    this.master.connect(this.ctx.destination);
    // gentle echo for a sense of space
    this.bus = this.ctx.createGain();
    const delay = this.ctx.createDelay(1);
    delay.delayTime.value = 0.32;
    const fb = this.ctx.createGain();
    fb.gain.value = 0.32;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 2600;
    this.bus.connect(this.master);
    this.bus.connect(delay);
    delay.connect(lp);
    lp.connect(fb);
    fb.connect(delay);
    lp.connect(this.master);
  }

  private tone(freq: number, t: number, dur: number, gain: number, type: OscillatorType, attack = 0.01) {
    if (!this.ctx || !this.bus) return;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(this.bus);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  private schedule = () => {
    if (!this.ctx) return;
    const tr = this.track;
    const stepDur = 60 / tr.bpm / 2;
    while (this.nextTime < this.ctx.currentTime + 0.25) {
      const chord = tr.chords[Math.floor(this.step / tr.stepsPerChord) % tr.chords.length];
      const inChord = this.step % tr.stepsPerChord;
      if (inChord === 0) {
        const len = stepDur * tr.stepsPerChord;
        chord.forEach((n) => this.tone(midi(n - 12), this.nextTime, len, tr.padGain, 'sine', len * 0.35));
      }
      const idx = tr.pattern[this.step % tr.pattern.length];
      if (idx >= 0) {
        const n = chord[idx % chord.length] + (idx >= chord.length ? 12 : 0) + 12;
        this.tone(midi(n), this.nextTime, stepDur * 3.2, tr.arpGain, tr.wave, 0.008);
        if (tr.wave === 'sine') this.tone(midi(n) * 2.01, this.nextTime, stepDur * 1.4, tr.arpGain * 0.25, 'sine', 0.004);
      }
      this.nextTime += stepDur;
      this.step++;
    }
  };

  async play(trackId: string) {
    this.ensure();
    if (!this.ctx) return;
    this.track = TRACKS.find((t) => t.id === trackId) ?? TRACKS[0];
    if (this.ctx.state === 'suspended') await this.ctx.resume();
    if (this.timer) window.clearInterval(this.timer);
    this.step = 0;
    this.nextTime = this.ctx.currentTime + 0.1;
    this.timer = window.setInterval(this.schedule, 60);
    this.playing = true;
  }

  pause() {
    if (this.timer) window.clearInterval(this.timer);
    this.timer = null;
    this.playing = false;
  }

  setMuted(m: boolean) {
    this.muted = m;
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 0.8, this.ctx.currentTime, 0.05);
  }

  destroy() {
    this.pause();
    void this.ctx?.close();
    this.ctx = null;
  }
}

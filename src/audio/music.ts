// A small Web Audio band for the two public-domain melodies.
// Instruments are synthesized: an erhu-like bowed lead (vibrato and glide), pipa-like plucked arpeggios,
// a wordless "ah" choir pad, a bass, and percussion (gong, woodblock, snare). Harmony is chosen per bar
// from the melody itself, so the arrangement follows whatever notes are in the song table.

/** [semitones from the tonic, beats]. null pitch = rest. */
export type Note = [number | null, number];

export interface Song {
  notes: Note[];
  /** Tonic frequency in Hz. */
  tonic: number;
  bpm: number;
  /** Beats before the first downbeat. */
  pickup: number;
  style: 'anthem' | 'march';
}

// 东方红 "The East Is Red": a Shaanxi folk tune. Numbered notation 5 56 2 | 1 16 2 | 5 5 61 65 | 1 16 2 | …
export const EAST_IS_RED: Note[] = [
  [7, 1], [7, 0.5], [9, 0.5], [2, 2],
  [0, 1], [0, 0.5], [-3, 0.5], [2, 2],
  [7, 1], [7, 0.5], [9, 0.5], [12, 0.5], [9, 0.5], [7, 1],
  [0, 1], [0, 0.5], [-3, 0.5], [2, 2],
  [7, 1], [2, 1], [0, 1], [-1, 0.5], [-3, 0.5],
  [-5, 1], [7, 1], [2, 1], [4, 0.5], [2, 0.5],
  [0, 1], [0, 0.5], [-3, 0.5], [2, 0.5], [4, 0.5], [2, 0.5], [0, 0.5],
  [0, 0.5], [-3, 0.5], [-5, 3],
  [null, 4],
];

// "The Internationale" (Pierre De Geyter, 1888), first two phrases.
export const INTERNATIONALE: Note[] = [
  [-5, 1],
  [0, 1.5], [-1, 0.5], [2, 0.5], [0, 0.5], [-5, 0.5], [-8, 0.5],
  [-3, 2], [-7, 1], [-3, 1],
  [2, 1.5], [0, 0.5], [-1, 0.5], [-3, 0.5], [-5, 0.5], [-7, 0.5],
  [-8, 3], [-5, 1],
  [0, 1.5], [-1, 0.5], [2, 0.5], [0, 0.5], [-5, 0.5], [-8, 0.5],
  [-3, 2], [-7, 1], [-3, 1],
  [2, 1], [0, 1], [-1, 1], [-1, 0.5], [2, 0.5],
  [0, 4], [null, 3],
];

const CHORDS: { root: number; tones: number[] }[] = [
  { root: 0, tones: [0, 4, 7] }, // I
  { root: 7, tones: [7, 11, 2] }, // V
  { root: 5, tones: [5, 9, 0] }, // IV
  { root: 9, tones: [9, 0, 4] }, // vi
  { root: 2, tones: [2, 5, 9] }, // ii
];
const pc = (n: number) => ((n % 12) + 12) % 12;

interface Plan {
  melody: { beat: number; pitch: number; beats: number; prev: number | null }[];
  bars: { beat: number; chord: (typeof CHORDS)[number] }[];
  total: number;
}

/** Turn a melody into timed notes plus a chord for each bar, picked by how long the melody sits on each chord's tones. */
export function plan(song: Song): Plan {
  const melody: Plan['melody'] = [];
  let beat = 0;
  let prev: number | null = null;
  for (const [pitch, beats] of song.notes) {
    if (pitch !== null) {
      melody.push({ beat, pitch, beats, prev });
      prev = pitch;
    }
    beat += beats;
  }
  const total = Math.ceil((beat - song.pickup) / 4) * 4 + song.pickup;
  const bars: Plan['bars'] = [];
  for (let b = song.pickup; b < total; b += 4) {
    const inBar = melody.filter((m) => m.beat < b + 4 && m.beat + m.beats > b);
    let best = CHORDS[0];
    let bestScore = -1;
    for (const c of CHORDS) {
      let score = 0;
      for (const m of inBar) {
        const overlap = Math.min(m.beat + m.beats, b + 4) - Math.max(m.beat, b);
        const strong = m.beat === b ? 1.5 : 1;
        if (c.tones.includes(pc(m.pitch))) score += overlap * strong;
      }
      if (c === CHORDS[0]) score += 0.25; // lean home
      if (score > bestScore) {
        best = c;
        bestScore = score;
      }
    }
    bars.push({ beat: b, chord: inBar.length ? best : CHORDS[0] });
  }
  return { melody, bars, total };
}

export class Band {
  private ctx: AudioContext;
  private out: GainNode;
  private reverb: ConvolverNode;
  private wet: GainNode;
  private noise: AudioBuffer;
  private timer: number | null = null;
  private loopStart = 0;
  private cursor = 0;
  private plan: Plan | null = null;
  private song: Song | null = null;

  constructor(ctx: AudioContext, destination: AudioNode) {
    this.ctx = ctx;
    this.out = ctx.createGain();
    this.out.gain.value = 0.9;
    this.out.connect(destination);
    this.reverb = ctx.createConvolver();
    this.reverb.buffer = this.impulse(2.8);
    this.wet = ctx.createGain();
    this.wet.gain.value = 0.35;
    this.reverb.connect(this.wet).connect(destination);
    this.noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }

  /** A hall: exponentially decaying stereo noise. */
  private impulse(seconds: number): AudioBuffer {
    const rate = this.ctx.sampleRate;
    const len = Math.floor(rate * seconds);
    const buf = this.ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    }
    return buf;
  }

  private send(node: AudioNode, wet = 1) {
    node.connect(this.out);
    if (wet > 0) {
      const g = this.ctx.createGain();
      g.gain.value = wet;
      node.connect(g).connect(this.reverb);
    }
  }

  start(song: Song) {
    this.stop();
    this.song = song;
    this.plan = plan(song);
    this.loopStart = this.ctx.currentTime + 0.2;
    this.cursor = 0;
    const tick = () => this.schedule();
    tick();
    this.timer = window.setInterval(tick, 120);
  }

  stop() {
    if (this.timer) window.clearInterval(this.timer);
    this.timer = null;
  }

  /** Schedule everything that falls in the next 0.7 s. */
  private schedule() {
    const song = this.song!;
    const p = this.plan!;
    const spb = 60 / song.bpm;
    const horizon = this.ctx.currentTime + 0.7;
    while (this.loopStart + this.cursor * spb < horizon) {
      const from = this.cursor;
      const to = from + 0.5; // half-beat grid
      const at = (beat: number) => this.loopStart + beat * spb;
      for (const m of p.melody) if (m.beat >= from && m.beat < to) this.lead(song, m.pitch, m.prev, at(m.beat), m.beats * spb);
      for (const bar of p.bars) {
        if (bar.beat >= from && bar.beat < to) this.barAccompaniment(song, bar.chord, at(bar.beat), spb, bar.beat === song.pickup);
      }
      if (song.style === 'march') {
        const b = from - song.pickup;
        if (b >= 0 && Number.isInteger(b)) this.snare(at(from), b % 2 === 1 ? 0.14 : 0.06);
      } else if (Number.isInteger(from) && from % 2 === 1) {
        this.woodblock(at(from));
      }
      this.cursor = to;
      if (this.cursor >= p.total) {
        this.loopStart += p.total * spb;
        this.cursor = 0;
      }
    }
  }

  private hz(song: Song, semis: number) {
    return song.tonic * Math.pow(2, semis / 12);
  }

  /** Bowed lead: saw through a soft filter, delayed vibrato, a short glide from the previous note. */
  private lead(song: Song, pitch: number, prev: number | null, t: number, dur: number) {
    const ctx = this.ctx;
    const f = this.hz(song, pitch);
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    const glideFrom = prev !== null && Math.abs(prev - pitch) <= 5 ? this.hz(song, prev) : f;
    osc.frequency.setValueAtTime(glideFrom, t);
    osc.frequency.exponentialRampToValueAtTime(f, t + 0.07);
    const vib = ctx.createOscillator();
    vib.frequency.value = 5.6;
    const vibDepth = ctx.createGain();
    vibDepth.gain.setValueAtTime(0, t);
    vibDepth.gain.linearRampToValueAtTime(f * 0.006, t + Math.min(0.35, dur * 0.6));
    vib.connect(vibDepth).connect(osc.frequency);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = song.style === 'march' ? 2600 : 2000;
    lp.Q.value = 1.2;
    const body = ctx.createBiquadFilter();
    body.type = 'peaking';
    body.frequency.value = 900;
    body.gain.value = 5;
    const g = ctx.createGain();
    const peak = song.style === 'march' ? 0.09 : 0.08;
    const len = Math.max(0.12, dur * 0.96);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.06);
    g.gain.setValueAtTime(peak * 0.85, t + len * 0.7);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    osc.connect(lp).connect(body).connect(g);
    this.send(g, 0.6);
    // Doubled an octave down by a softer voice in the march, like a brass section.
    if (song.style === 'march') {
      const o2 = ctx.createOscillator();
      o2.type = 'square';
      o2.frequency.value = f / 2;
      const g2 = ctx.createGain();
      g2.gain.setValueAtTime(0.0001, t);
      g2.gain.exponentialRampToValueAtTime(0.03, t + 0.05);
      g2.gain.exponentialRampToValueAtTime(0.0001, t + len);
      const lp2 = ctx.createBiquadFilter();
      lp2.type = 'lowpass';
      lp2.frequency.value = 1200;
      o2.connect(lp2).connect(g2);
      this.send(g2, 0.4);
      o2.start(t);
      o2.stop(t + len + 0.05);
    }
    osc.start(t);
    vib.start(t);
    osc.stop(t + len + 0.05);
    vib.stop(t + len + 0.05);
  }

  private barAccompaniment(song: Song, chord: (typeof CHORDS)[number], t: number, spb: number, phraseStart: boolean) {
    const barLen = spb * 4;
    // Choir pad: three "ah" voices.
    for (const tone of chord.tones) this.choir(this.hz(song, pc(tone) - 12), t, barLen);
    // Bass on beats 1 and 3.
    this.bass(this.hz(song, pc(chord.root) - 24), t, spb * 1.8);
    this.bass(this.hz(song, pc(chord.root) - 24 + (song.style === 'march' ? 7 : 0)), t + spb * 2, spb * 1.8);
    // Pipa: plucked arpeggio in eighths.
    const arp = [chord.tones[0], chord.tones[1], chord.tones[2], chord.tones[1] + 12, chord.tones[2], chord.tones[1], chord.tones[0] + 12, chord.tones[2]];
    arp.forEach((n, i) => this.pluck(this.hz(song, pc(n)), t + i * spb * 0.5, i % 2 === 0 ? 0.05 : 0.035));
    if (phraseStart) this.gong(t);
  }

  private choir(f: number, t: number, len: number) {
    const ctx = this.ctx;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.022, t + 0.5);
    g.gain.setValueAtTime(0.022, t + len - 0.3);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len + 0.4);
    // Vowel "ah": formants near 700 Hz and 1150 Hz.
    const f1 = ctx.createBiquadFilter();
    f1.type = 'bandpass';
    f1.frequency.value = 700;
    f1.Q.value = 5;
    const f2 = ctx.createBiquadFilter();
    f2.type = 'bandpass';
    f2.frequency.value = 1150;
    f2.Q.value = 6;
    for (const detune of [-7, 6]) {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = f;
      o.detune.value = detune;
      o.connect(f1);
      o.connect(f2);
      o.start(t);
      o.stop(t + len + 0.5);
    }
    const mix = ctx.createGain();
    mix.gain.value = 3;
    f1.connect(mix);
    f2.connect(mix);
    mix.connect(g);
    this.send(g, 1);
  }

  private bass(f: number, t: number, len: number) {
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.value = f;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.14, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g);
    this.send(g, 0.15);
    o.start(t);
    o.stop(t + len + 0.05);
  }

  private pluck(f: number, t: number, gain: number) {
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.value = f;
    const o2 = ctx.createOscillator();
    o2.type = 'sine';
    o2.frequency.value = f * 3;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
    const g2 = ctx.createGain();
    g2.gain.value = 0.3;
    o.connect(g);
    o2.connect(g2).connect(g);
    this.send(g, 0.5);
    o.start(t);
    o2.start(t);
    o.stop(t + 0.55);
    o2.stop(t + 0.55);
  }

  private gong(t: number) {
    const ctx = this.ctx;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.2, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 4);
    for (const [f, a] of [
      [92, 1],
      [139, 0.6],
      [211, 0.35],
      [297, 0.2],
    ]) {
      const o = ctx.createOscillator();
      o.frequency.setValueAtTime(f * 1.02, t);
      o.frequency.exponentialRampToValueAtTime(f, t + 1.5);
      const og = ctx.createGain();
      og.gain.value = a;
      o.connect(og).connect(g);
      o.start(t);
      o.stop(t + 4.1);
    }
    this.send(g, 0.8);
  }

  private woodblock(t: number) {
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    o.frequency.value = 1250;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.05, t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
    o.connect(g);
    this.send(g, 0.3);
    o.start(t);
    o.stop(t + 0.1);
  }

  private snare(t: number, gain: number) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 1500;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    src.connect(hp).connect(g);
    this.send(g, 0.3);
    src.start(t);
    src.stop(t + 0.2);
  }
}

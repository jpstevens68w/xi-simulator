// Procedural audio with the Web Audio API. No audio files are shipped.
// Music: original, simplified arrangements of two public-domain melodies, played by a tiny sequencer:
//  - "The East Is Red" (东方红), a Shaanxi folk tune, for the title and end screens.
//  - "The Internationale" (Pierre De Geyter, 1888; he died in 1932), for the Five-Year Plan congresses.
// In meetings, a slow pentatonic guzheng-like ambient loop. The national anthem is deliberately not used.
// Nothing plays until the first user gesture (browser autoplay rules).

export type Scene = 'title' | 'meeting' | 'congress';

/** [semitones from the tonic, beats]. null pitch = rest. */
type Note = [number | null, number];

// 东方红, in numbered notation 5 56 2 | 1 16 2 | 5 5 61 65 | 1 16 2 | ...
const EAST_IS_RED: Note[] = [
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

// The Internationale, first two phrases.
const INTERNATIONALE: Note[] = [
  [-5, 1],
  [0, 1.5], [-1, 0.5], [2, 0.5], [0, 0.5], [-5, 0.5], [-8, 0.5],
  [-3, 2], [-7, 1], [-3, 1],
  [2, 1.5], [0, 0.5], [-1, 0.5], [-3, 0.5], [-5, 0.5], [-7, 0.5],
  [-8, 3], [-5, 1],
  [0, 1.5], [-1, 0.5], [2, 0.5], [0, 0.5], [-5, 0.5], [-8, 0.5],
  [-3, 2], [-7, 1], [-3, 1],
  [2, 1], [0, 1], [-1, 1], [-1, 0.5], [2, 0.5],
  [0, 3], [null, 5],
];

const SONGS: Record<Exclude<Scene, 'meeting'>, { notes: Note[]; tonic: number; bpm: number; bass: number[] }> = {
  // Tonic D4; a slow, stately tempo.
  title: { notes: EAST_IS_RED, tonic: 293.66, bpm: 66, bass: [0, -5, 0, -5] },
  // Tonic C4; a march.
  congress: { notes: INTERNATIONALE, tonic: 261.63, bpm: 84, bass: [0, -7, -5, 0] },
};

type Sfx = 'click' | 'choose' | 'turn' | 'good' | 'bad' | 'end';

const PENTATONIC = [0, 2, 4, 7, 9]; // gong, shang, jue, zhi, yu
const BASE_HZ = 220; // A3

class AudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private delay: DelayNode | null = null;
  private timer: number | null = null;
  private step = 0;
  private scene: Scene = 'title';
  private nextTime = 0;
  muted = false;

  private ensure(): AudioContext | null {
    if (this.ctx) return this.ctx;
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    try {
      this.ctx = new Ctor();
    } catch {
      return null;
    }
    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.5;
    this.master.connect(this.ctx.destination);
    this.musicBus = this.ctx.createGain();
    this.musicBus.gain.value = 0.25;
    this.delay = this.ctx.createDelay(1);
    this.delay.delayTime.value = 0.42;
    const feedback = this.ctx.createGain();
    feedback.gain.value = 0.35;
    this.delay.connect(feedback).connect(this.delay);
    this.musicBus.connect(this.master);
    this.musicBus.connect(this.delay);
    this.delay.connect(this.master);
    return this.ctx;
  }

  /** Call from a user gesture. Starts ambient music if not muted. */
  unlock() {
    const ctx = this.ensure();
    if (!ctx) return;
    if (ctx.state === 'suspended') void ctx.resume();
    if (!this.timer) this.startMusic();
  }

  /** Switch the background music. Safe to call before unlock: it only records the scene. */
  setScene(scene: Scene) {
    if (scene === this.scene) return;
    this.scene = scene;
    if (this.timer) {
      window.clearInterval(this.timer);
      this.timer = null;
      this.startMusic();
    }
  }

  setMuted(m: boolean) {
    this.muted = m;
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 0.5, this.ctx.currentTime, 0.05);
  }

  private tone(freq: number, start: number, dur: number, opts: { type?: OscillatorType; gain?: number; bus?: AudioNode; attack?: number } = {}) {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = opts.type ?? 'sine';
    osc.frequency.value = freq;
    const peak = opts.gain ?? 0.2;
    const attack = opts.attack ?? 0.01;
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(peak, start + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    osc.connect(g).connect(opts.bus ?? this.master!);
    osc.start(start);
    osc.stop(start + dur + 0.05);
  }

  private note(degree: number, octave = 0) {
    const semis = PENTATONIC[((degree % 5) + 5) % 5] + 12 * (octave + Math.floor(degree / 5));
    return BASE_HZ * Math.pow(2, semis / 12);
  }

  private startMusic() {
    if (!this.ctx) return;
    this.step = 0;
    this.nextTime = this.ctx.currentTime + 0.3;
    if (this.scene === 'meeting') {
      const tick = () => {
        const ctx = this.ctx;
        if (!ctx || !this.musicBus) return;
        const now = ctx.currentTime + 0.05;
        // Slow plucked melody with an occasional drone, like a guzheng in an empty hall.
        const phrase = [0, 2, 4, 3, 2, 4, 5, 3, 1, 2, 0, -1];
        const deg = phrase[this.step % phrase.length] + (this.step % 24 >= 12 ? 1 : 0);
        if (this.step % 3 !== 2) this.pluck(this.note(deg, 0), now, 2.4, 0.12);
        if (this.step % 6 === 0) this.tone(this.note(0, -1), now, 6, { type: 'sine', gain: 0.08, bus: this.musicBus, attack: 1.2 });
        this.step++;
      };
      tick();
      this.timer = window.setInterval(tick, 1100);
      return;
    }
    const song = SONGS[this.scene];
    const beat = 60 / song.bpm;
    const total = song.notes.reduce((s, n) => s + n[1], 0);
    let beatPos = 0;
    // Lookahead scheduler: every 150 ms, schedule whatever falls in the next 600 ms.
    const tick = () => {
      const ctx = this.ctx;
      if (!ctx || !this.musicBus) return;
      while (this.nextTime < ctx.currentTime + 0.6) {
        const [pitch, beats] = song.notes[this.step % song.notes.length];
        const dur = beats * beat;
        if (pitch !== null) {
          const f = song.tonic * Math.pow(2, pitch / 12);
          if (this.scene === 'title') {
            // Bright, bell-like lead over a soft pad.
            this.tone(f, this.nextTime, Math.max(0.6, dur * 1.6), { type: 'triangle', gain: 0.13, bus: this.musicBus, attack: 0.01 });
            this.tone(f * 2, this.nextTime, Math.max(0.4, dur), { type: 'sine', gain: 0.03, bus: this.musicBus, attack: 0.01 });
          } else {
            // Brass-like lead: two detuned saws through the bus, soft attack.
            this.tone(f, this.nextTime, dur * 0.95, { type: 'sawtooth', gain: 0.045, bus: this.musicBus, attack: 0.06 });
            this.tone(f * 1.004, this.nextTime, dur * 0.95, { type: 'square', gain: 0.025, bus: this.musicBus, attack: 0.06 });
          }
        }
        // Bass on each bar (4 beats).
        if (Math.abs(beatPos % 4) < 1e-6) {
          const bar = Math.floor(beatPos / 4);
          const b = song.bass[bar % song.bass.length];
          this.tone(song.tonic * Math.pow(2, (b - 24) / 12), this.nextTime, beat * 3.6, { type: 'sine', gain: 0.1, bus: this.musicBus, attack: 0.2 });
        }
        beatPos = (beatPos + beats) % total;
        this.nextTime += dur;
        this.step++;
      }
    };
    tick();
    this.timer = window.setInterval(tick, 150);
  }

  private pluck(freq: number, start: number, dur: number, gain: number) {
    this.tone(freq, start, dur, { type: 'triangle', gain, bus: this.musicBus!, attack: 0.005 });
    this.tone(freq * 2, start, dur * 0.4, { type: 'sine', gain: gain * 0.25, bus: this.musicBus!, attack: 0.005 });
  }

  play(sfx: Sfx) {
    const ctx = this.ensure();
    if (!ctx || this.muted) return;
    const t = ctx.currentTime + 0.01;
    switch (sfx) {
      case 'click':
        this.tone(880, t, 0.08, { type: 'square', gain: 0.04 });
        break;
      case 'choose':
        this.tone(this.note(2, 1), t, 0.25, { type: 'triangle', gain: 0.15 });
        this.tone(this.note(4, 1), t + 0.08, 0.35, { type: 'triangle', gain: 0.12 });
        break;
      case 'turn':
        // A soft gong: low partials with a slow decay.
        this.tone(98, t, 2.5, { gain: 0.25, attack: 0.005 });
        this.tone(147.5, t, 1.8, { gain: 0.1, attack: 0.005 });
        this.tone(233, t, 1.2, { gain: 0.05, attack: 0.005 });
        break;
      case 'good':
        [0, 2, 4].forEach((d, i) => this.tone(this.note(d, 1), t + i * 0.1, 0.5, { type: 'triangle', gain: 0.12 }));
        break;
      case 'bad':
        this.tone(this.note(1, 0), t, 0.4, { type: 'sawtooth', gain: 0.05 });
        this.tone(this.note(0, 0) * 0.94, t + 0.12, 0.6, { type: 'sawtooth', gain: 0.05 });
        break;
      case 'end':
        [4, 3, 2, 0, -1].forEach((d, i) => this.tone(this.note(d, 0), t + i * 0.3, 1.2, { type: 'triangle', gain: 0.14 }));
        break;
    }
  }
}

export const audio = new AudioEngine();

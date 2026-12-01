// Procedural audio with the Web Audio API: a gentle pentatonic ambient loop and short UI sounds.
// No audio files are shipped. Nothing plays until the first user gesture (browser autoplay rules).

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
    const tick = () => {
      const ctx = this.ctx;
      if (!ctx || !this.musicBus) return;
      const now = ctx.currentTime + 0.05;
      // Slow plucked melody with occasional drone, like a guzheng in an empty hall.
      const phrase = [0, 2, 4, 3, 2, 4, 5, 3, 1, 2, 0, -1];
      const deg = phrase[this.step % phrase.length] + (this.step % 24 >= 12 ? 1 : 0);
      if (this.step % 3 !== 2) this.tone(this.note(deg, 0), now, 2.4, { type: 'triangle', gain: 0.12, bus: this.musicBus });
      if (this.step % 6 === 0) this.tone(this.note(0, -1), now, 6, { type: 'sine', gain: 0.08, bus: this.musicBus, attack: 1.2 });
      this.step++;
    };
    tick();
    this.timer = window.setInterval(tick, 1100);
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

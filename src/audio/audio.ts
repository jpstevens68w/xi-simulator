// Music and sound effects.
// Title and end screens: "Rise of the Eastern Dawn"; Five-Year Plans: "Dawn of the People's Rise".
// Both are custom tracks supplied for this game (public/music). If a track cannot load, the game falls back
// to synthesized arrangements of two public-domain melodies (see ./music.ts): "The East Is Red" (东方红) and
// "The Internationale" (De Geyter, 1888). In meetings, a slow pentatonic guzheng-like ambient loop.
// The national anthem is deliberately not used. Nothing plays until the first user gesture (autoplay rules).

export type Scene = 'title' | 'meeting' | 'congress';

import { Band, EAST_IS_RED, INTERNATIONALE } from './music';
import type { Song } from './music';

const SONGS: Record<Exclude<Scene, 'meeting'>, Song> = {
  // Tonic D4: stately, with gong and woodblock.
  title: { notes: EAST_IS_RED, tonic: 293.66, bpm: 70, pickup: 0, style: 'anthem' },
  // Tonic C4: a march with snare.
  congress: { notes: INTERNATIONALE, tonic: 261.63, bpm: 88, pickup: 1, style: 'march' },
};

/** Custom tracks per scene, relative to the page so the build works on any static host. */
const TRACKS: Partial<Record<Scene, string>> = {
  title: './music/rise-of-the-eastern-dawn.mp3',
  congress: './music/dawn-of-the-peoples-rise.mp3',
};
const TRACK_VOLUME = 0.45;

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
  private band: Band | null = null;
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
    if (!this.timer && !this.playing) this.startMusic();
  }

  /** Switch the background music. Safe to call before unlock: it only records the scene. */
  setScene(scene: Scene) {
    if (scene === this.scene) return;
    this.scene = scene;
    if (this.playing || this.timer) {
      if (this.timer) window.clearInterval(this.timer);
      this.timer = null;
      this.band?.stop();
      this.stopTracks();
      this.startMusic();
    }
  }

  setMuted(m: boolean) {
    this.muted = m;
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 0.5, this.ctx.currentTime, 0.05);
    for (const el of Object.values(this.tracks)) el.muted = m;
  }

  private tracks: Partial<Record<Scene, HTMLAudioElement>> = {};
  private failed = new Set<Scene>();

  private stopTracks() {
    for (const el of Object.values(this.tracks)) el.pause();
  }

  /** Play the scene's custom track. Returns false when there is none or it already failed, so the caller can synthesize. */
  private playTrack(scene: Scene): boolean {
    const src = TRACKS[scene];
    if (!src || this.failed.has(scene) || typeof Audio === 'undefined') return false;
    let el = this.tracks[scene];
    if (!el) {
      el = new Audio(src);
      el.loop = true;
      el.preload = 'auto';
      el.volume = TRACK_VOLUME;
      el.addEventListener('error', () => this.fallback(scene));
      this.tracks[scene] = el;
    }
    el.muted = this.muted;
    el.play().catch(() => this.fallback(scene));
    return true;
  }

  private fallback(scene: Scene) {
    if (this.failed.has(scene)) return;
    this.failed.add(scene);
    this.tracks[scene]?.pause();
    if (this.scene === scene) this.startMusic();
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

  private playing = false;

  private startMusic() {
    if (!this.ctx) return;
    this.step = 0;
    this.playing = this.scene === 'meeting';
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
    if (this.playTrack(this.scene)) {
      this.playing = true;
      return;
    }
    if (!this.band && this.master) {
      const bus = this.ctx.createGain();
      bus.gain.value = 0.32;
      bus.connect(this.master);
      this.band = new Band(this.ctx, bus);
    }
    this.band?.start(SONGS[this.scene]);
    this.playing = true;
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

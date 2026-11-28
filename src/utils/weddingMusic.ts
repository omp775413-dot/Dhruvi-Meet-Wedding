// Multi-track Indian & Royal Wedding Music Engine
// Supports 3 synthesized studio-warm instrumental tunes + user-selected custom audio file (MP3/WAV/M4A).

export type WeddingTuneMode =
  | 'mangal-rang'
  | 'piano-strings'
  | 'flute-harp'
  | 'shehnai'
  | 'custom';

export const DEFAULT_MANGAL_RANG_AUDIO_PATH =
  '/assets/aistudio/Mangal_Rang_Instrumental__Ramayana__A.R._Rahman_-_Explain_By_Aq_7980fcc5.mp3';

interface MelodyStep {
  freq: number;
  chord: number[];
  duration: number;
  graceFrom?: number;
}

class WeddingMusicPlayer {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private mode: WeddingTuneMode = 'mangal-rang';
  private stepTimerId: number | null = null;
  private padOscillators: OscillatorNode[] = [];
  private masterGain: GainNode | null = null;
  private echoInput: GainNode | null = null;
  private stepIndex = 0;

  // Embedded Mangal Rang MP3 & optional custom uploaded audio element
  private mp3Audio: HTMLAudioElement | null = null;
  private customAudioUrl: string | null = null;
  private customTrackName: string | null = null;

  // 1. Royal Piano & Strings (Warm romantic wedding progression in D Major)
  private readonly pianoPhrase: MelodyStep[] = [
    { freq: 587.33, chord: [146.83, 220.0, 369.99], duration: 1.1 }, // D5 over D
    { freq: 554.37, chord: [220.0, 277.18, 329.63], duration: 1.1 }, // C#5 over A
    { freq: 493.88, chord: [123.47, 293.66, 369.99], duration: 1.1 }, // B4 over Bm
    { freq: 440.0, chord: [185.0, 277.18, 369.99], duration: 1.1 }, // A4 over F#m
    { freq: 392.0, chord: [196.0, 246.94, 293.66], duration: 1.1 }, // G4 over G
    { freq: 369.99, chord: [146.83, 220.0, 293.66], duration: 1.1 }, // F#4 over D
    { freq: 392.0, chord: [196.0, 246.94, 293.66], duration: 1.1 }, // G4 over G
    { freq: 440.0, chord: [220.0, 277.18, 329.63], duration: 1.3 }, // A4 over A

    { freq: 739.99, graceFrom: 659.25, chord: [146.83, 220.0, 369.99], duration: 1.1 }, // F#5
    { freq: 659.25, chord: [220.0, 277.18, 329.63], duration: 1.1 }, // E5
    { freq: 587.33, chord: [123.47, 293.66, 369.99], duration: 1.1 }, // D5
    { freq: 554.37, chord: [185.0, 277.18, 369.99], duration: 1.1 }, // C#5
    { freq: 493.88, chord: [196.0, 246.94, 293.66], duration: 1.1 }, // B4
    { freq: 440.0, chord: [146.83, 220.0, 293.66], duration: 1.1 }, // A4
    { freq: 493.88, chord: [196.0, 246.94, 293.66], duration: 1.0 }, // B4
    { freq: 554.37, chord: [220.0, 277.18, 329.63], duration: 1.4 }, // C#5
  ];

  // 2. Soft Bansuri Flute & Harp (Raag Yaman peaceful wedding melody)
  private readonly flutePhrase: MelodyStep[] = [
    { freq: 329.63, graceFrom: 293.66, chord: [146.83, 220.0, 369.99], duration: 1.2 },
    { freq: 369.99, graceFrom: 329.63, chord: [146.83, 220.0, 369.99], duration: 1.0 },
    { freq: 415.3, chord: [220.0, 277.18, 329.63], duration: 0.9 },
    { freq: 440.0, graceFrom: 415.3, chord: [220.0, 293.66, 369.99], duration: 1.6 },
    { freq: 369.99, chord: [146.83, 220.0, 293.66], duration: 0.9 },
    { freq: 329.63, chord: [220.0, 277.18, 329.63], duration: 0.9 },
    { freq: 293.66, graceFrom: 329.63, chord: [146.83, 220.0, 293.66], duration: 1.8 },
    { freq: 440.0, chord: [220.0, 277.18, 369.99], duration: 0.9 },
    { freq: 493.88, chord: [196.0, 246.94, 369.99], duration: 0.9 },
    { freq: 554.37, graceFrom: 493.88, chord: [220.0, 277.18, 329.63], duration: 1.1 },
    { freq: 587.33, graceFrom: 554.37, chord: [146.83, 220.0, 369.99], duration: 1.9 },
    { freq: 493.88, chord: [196.0, 246.94, 293.66], duration: 0.9 },
    { freq: 440.0, graceFrom: 493.88, chord: [220.0, 293.66, 369.99], duration: 1.1 },
    { freq: 369.99, chord: [146.83, 220.0, 293.66], duration: 1.0 },
    { freq: 293.66, graceFrom: 329.63, chord: [146.83, 220.0, 293.66], duration: 2.0 },
  ];

  // 3. Auspicious Lagna Shehnai (Raag Bhupali smooth reed)
  private readonly shehnaiPhrase: MelodyStep[] = [
    { freq: 293.66, graceFrom: 261.63, chord: [146.83, 220.0], duration: 0.8 },
    { freq: 329.63, chord: [146.83, 220.0], duration: 0.5 },
    { freq: 369.99, graceFrom: 329.63, chord: [146.83, 220.0, 293.66], duration: 0.9 },
    { freq: 440.0, graceFrom: 392.0, chord: [220.0, 293.66], duration: 0.95 },
    { freq: 493.88, graceFrom: 440.0, chord: [196.0, 293.66], duration: 0.7 },
    { freq: 440.0, chord: [220.0, 293.66], duration: 1.0 },
    { freq: 587.33, graceFrom: 493.88, chord: [146.83, 220.0, 369.99], duration: 1.3 },
    { freq: 493.88, chord: [196.0, 293.66], duration: 0.6 },
    { freq: 440.0, graceFrom: 493.88, chord: [220.0, 293.66], duration: 0.8 },
    { freq: 369.99, chord: [146.83, 220.0, 293.66], duration: 0.9 },
    { freq: 329.63, graceFrom: 369.99, chord: [220.0, 293.66], duration: 0.75 },
    { freq: 293.66, graceFrom: 329.63, chord: [146.83, 220.0, 293.66], duration: 1.6 },
  ];

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  playSwitchChime() {
    this.ensureContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    [587.33, 739.99, 880.0, 1174.66].forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.07);
      gain.gain.setValueAtTime(0.001, now + idx * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.06, now + 0.05 + idx * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8 + idx * 0.07);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + idx * 0.07);
      osc.stop(now + 1.9 + idx * 0.07);
    });
  }

  private setupSpatialChain() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.001, now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.45, now + 0.8);
    this.masterGain.connect(this.ctx.destination);

    this.echoInput = this.ctx.createGain();
    const delay = this.ctx.createDelay(1.0);
    delay.delayTime.setValueAtTime(0.34, now);

    const feedback = this.ctx.createGain();
    feedback.gain.setValueAtTime(0.28, now);

    const echoFilter = this.ctx.createBiquadFilter();
    echoFilter.type = 'lowpass';
    echoFilter.frequency.setValueAtTime(1500, now);

    const wetGain = this.ctx.createGain();
    wetGain.gain.setValueAtTime(0.32, now);

    this.echoInput.connect(this.masterGain);
    this.echoInput.connect(delay);
    delay.connect(echoFilter);
    echoFilter.connect(feedback);
    feedback.connect(delay);
    echoFilter.connect(wetGain);
    wetGain.connect(this.masterGain);
  }

  private startPad() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const padGain = this.ctx.createGain();
    padGain.gain.setValueAtTime(0.001, now);
    padGain.gain.exponentialRampToValueAtTime(0.04, now + 1.5);

    const padFilter = this.ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.setValueAtTime(580, now);

    padFilter.connect(padGain);
    padGain.connect(this.masterGain);

    [146.83, 220.0].forEach((f, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);
      if (idx === 1) osc.detune.setValueAtTime(2.5, now);
      osc.connect(padFilter);
      osc.start(now);
      this.padOscillators.push(osc);
    });
  }

  private playPianoAndStrings(step: MelodyStep) {
    if (!this.ctx || !this.echoInput) return;
    const now = this.ctx.currentTime;

    // Silky Piano Melody Voice (warm sine + soft 2nd harmonic)
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc1.type = 'sine';
    osc2.type = 'triangle';
    const startFreq = step.graceFrom ?? step.freq;
    osc1.frequency.setValueAtTime(startFreq, now);
    osc2.frequency.setValueAtTime(startFreq * 2, now);

    if (step.graceFrom) {
      osc1.frequency.exponentialRampToValueAtTime(step.freq, now + 0.12);
      osc2.frequency.exponentialRampToValueAtTime(step.freq * 2, now + 0.12);
    }

    const overGain = this.ctx.createGain();
    overGain.gain.setValueAtTime(0.14, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(650, now + step.duration);

    gain.gain.setValueAtTime(0.0005, now);
    gain.gain.exponentialRampToValueAtTime(0.14, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.045, now + step.duration * 0.55);
    gain.gain.exponentialRampToValueAtTime(0.0003, now + step.duration + 0.55);

    osc1.connect(filter);
    osc2.connect(overGain);
    overGain.connect(filter);
    filter.connect(gain);
    gain.connect(this.echoInput);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + step.duration + 0.6);
    osc2.stop(now + step.duration + 0.6);

    // Gentle Arpeggiated Harp/Piano Accompaniment Chord
    step.chord.forEach((noteFreq, i) => {
      if (!this.ctx || !this.echoInput) return;
      const t = now + i * 0.14;
      const cOsc = this.ctx.createOscillator();
      const cGain = this.ctx.createGain();
      cOsc.type = 'sine';
      cOsc.frequency.setValueAtTime(noteFreq, t);
      cGain.gain.setValueAtTime(0.0005, t);
      cGain.gain.exponentialRampToValueAtTime(0.055, t + 0.03);
      cGain.gain.exponentialRampToValueAtTime(0.0003, t + 1.3);
      cOsc.connect(cGain);
      cGain.connect(this.echoInput);
      cOsc.start(t);
      cOsc.stop(t + 1.35);
    });
  }

  private playFluteAndHarp(step: MelodyStep, warmReed = false) {
    if (!this.ctx || !this.echoInput) return;
    const now = this.ctx.currentTime;

    const lead = this.ctx.createOscillator();
    const over = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    lead.type = warmReed ? 'triangle' : 'sine';
    over.type = 'triangle';

    if (step.graceFrom) {
      lead.frequency.setValueAtTime(step.graceFrom, now);
      lead.frequency.exponentialRampToValueAtTime(step.freq, now + 0.16);
      over.frequency.setValueAtTime(step.graceFrom, now);
      over.frequency.exponentialRampToValueAtTime(step.freq, now + 0.16);
    } else {
      lead.frequency.setValueAtTime(step.freq, now);
      over.frequency.setValueAtTime(step.freq, now);
    }

    const vib = this.ctx.createOscillator();
    const vibGain = this.ctx.createGain();
    vib.frequency.setValueAtTime(4.8, now);
    vibGain.gain.setValueAtTime(warmReed ? 2.5 : 2.0, now);
    vib.connect(vibGain);
    vibGain.connect(lead.frequency);
    vib.start(now);

    const overGain = this.ctx.createGain();
    overGain.gain.setValueAtTime(warmReed ? 0.35 : 0.18, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(warmReed ? 1450 : 1750, now);

    gain.gain.setValueAtTime(0.0005, now);
    gain.gain.exponentialRampToValueAtTime(0.11, now + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.075, now + step.duration * 0.65);
    gain.gain.exponentialRampToValueAtTime(0.0004, now + step.duration + 0.4);

    lead.connect(filter);
    over.connect(overGain);
    overGain.connect(filter);
    filter.connect(gain);
    gain.connect(this.echoInput);

    lead.start(now);
    over.start(now);
    lead.stop(now + step.duration + 0.45);
    over.stop(now + step.duration + 0.45);
    vib.stop(now + step.duration + 0.45);

    // Harp / Santoor chord note
    const harpFreq = step.chord[0] * 2;
    const harp = this.ctx.createOscillator();
    const harpGain = this.ctx.createGain();
    harp.type = 'sine';
    harp.frequency.setValueAtTime(harpFreq, now + 0.06);
    harpGain.gain.setValueAtTime(0.0005, now + 0.06);
    harpGain.gain.exponentialRampToValueAtTime(0.05, now + 0.09);
    harpGain.gain.exponentialRampToValueAtTime(0.0003, now + 1.4);
    harp.connect(harpGain);
    harpGain.connect(this.echoInput);
    harp.start(now + 0.06);
    harp.stop(now + 1.45);
  }

  private scheduleNextNote() {
    if (!this.isPlaying || this.mode === 'custom') return;
    const phrase =
      this.mode === 'piano-strings'
        ? this.pianoPhrase
        : this.mode === 'flute-harp'
          ? this.flutePhrase
          : this.shehnaiPhrase;

    const step = phrase[this.stepIndex % phrase.length];
    if (this.mode === 'piano-strings') {
      this.playPianoAndStrings(step);
    } else if (this.mode === 'flute-harp') {
      this.playFluteAndHarp(step, false);
    } else {
      this.playFluteAndHarp(step, true);
    }

    this.stepIndex += 1;
    this.stepTimerId = window.setTimeout(() => {
      this.scheduleNextNote();
    }, step.duration * 1000);
  }

  private ensureMp3Audio(src: string): HTMLAudioElement {
    if (!this.mp3Audio) {
      this.mp3Audio = new Audio();
      this.mp3Audio.loop = true;
      this.mp3Audio.volume = 0.72;
    }
    if (this.mp3Audio.getAttribute('data-src') !== src) {
      this.mp3Audio.src = src;
      this.mp3Audio.setAttribute('data-src', src);
    }
    return this.mp3Audio;
  }

  setCustomAudioFile(file: File): string {
    if (this.customAudioUrl) {
      URL.revokeObjectURL(this.customAudioUrl);
    }
    this.customAudioUrl = URL.createObjectURL(file);
    this.customTrackName = file.name.replace(/\.[^/.]+$/, '');

    this.setMode('custom');
    const audio = this.ensureMp3Audio(this.customAudioUrl);
    if (!this.isPlaying) {
      this.isPlaying = true;
    }
    void audio.play();
    return this.customTrackName;
  }

  getCustomTrackName(): string | null {
    return this.customTrackName;
  }

  setMode(mode: WeddingTuneMode) {
    if (this.mode === mode) return;
    const wasPlaying = this.isPlaying;
    if (wasPlaying) {
      this.pause();
    }
    this.mode = mode;
    this.stepIndex = 0;
    if (wasPlaying) {
      this.start(mode);
    }
  }

  getMode(): WeddingTuneMode {
    return this.mode;
  }

  primeAudio(mode: WeddingTuneMode) {
    if (mode === 'mangal-rang') {
      const audio = this.ensureMp3Audio(DEFAULT_MANGAL_RANG_AUDIO_PATH);
      audio.muted = true;
      void audio.play().then(() => {
        if (!this.isPlaying) {
          audio.pause();
          audio.currentTime = 0;
        }
        audio.muted = false;
      }).catch(() => {
        audio.muted = false;
      });
    } else {
      this.ensureContext();
    }
  }

  start(mode?: WeddingTuneMode) {
    if (mode) {
      this.mode = mode;
    }
    if (this.isPlaying) return;

    if (this.mode === 'mangal-rang') {
      const audio = this.ensureMp3Audio(DEFAULT_MANGAL_RANG_AUDIO_PATH);
      this.isPlaying = true;
      void audio.play();
      return;
    }

    if (this.mode === 'custom' && this.customAudioUrl) {
      const audio = this.ensureMp3Audio(this.customAudioUrl);
      this.isPlaying = true;
      void audio.play();
      return;
    }

    this.ensureContext();
    if (!this.ctx) return;

    this.setupSpatialChain();
    this.startPad();
    this.isPlaying = true;
    this.stepIndex = 0;
    this.scheduleNextNote();
  }

  pause() {
    if (!this.isPlaying) return;
    this.isPlaying = false;

    if (this.mp3Audio && !this.mp3Audio.paused) {
      this.mp3Audio.pause();
    }

    if (this.stepTimerId !== null) {
      window.clearTimeout(this.stepTimerId);
      this.stepTimerId = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(
        Math.max(0.001, this.masterGain.gain.value),
        now
      );
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
    }

    const pads = [...this.padOscillators];
    this.padOscillators = [];

    window.setTimeout(() => {
      pads.forEach((osc) => {
        try {
          osc.stop();
        } catch {
          // Already stopped
        }
      });
    }, 450);
  }
}

export const weddingMusic = new WeddingMusicPlayer();

// Web Audio API Synthesizer for cyber sound effects
// Does not depend on external MP3/WAV files and works instantly on all devices.

class SoundEffectsManager {
  private ctx: AudioContext | null = null;
  public enabled: boolean = true;

  constructor() {
    // AudioContext will be initialized on first user interaction
  }

  private initContext() {
    if (!this.ctx && typeof window !== "undefined") {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  /**
   * Subtle high-tech beep when hovering buttons or links
   */
  playHover() {
    if (!this.enabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(800, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1400, this.ctx.currentTime + 0.05);

      gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.05);
    } catch {
      // Audio context silenced or not allowed
    }
  }

  /**
   * Crisp futuristic laser click when clicking buttons
   */
  playClick() {
    if (!this.enabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(1200, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, this.ctx.currentTime + 0.09);

      gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.09);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.09);
    } catch {
      // Audio context silenced
    }
  }

  /**
   * Deep cyber pulse on success / launch
   */
  playSuccess() {
    if (!this.enabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(350, now);
      osc.frequency.exponentialRampToValueAtTime(700, now + 0.2);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(now + 0.35);
    } catch {
      // Audio context silenced
    }
  }

  /**
   * Cinematic Futuristic AI Boot-Up Sci-Fi Drone & Synthesized Power Chime
   */
  playBootSequence() {
    if (!this.enabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;

      // 1. Deep Sub Bass Cyber Swell (Rising Power Drone)
      const subOsc = this.ctx.createOscillator();
      const subGain = this.ctx.createGain();

      subOsc.type = "sawtooth";
      subOsc.frequency.setValueAtTime(45, now);
      subOsc.frequency.exponentialRampToValueAtTime(140, now + 1.2);
      subOsc.frequency.exponentialRampToValueAtTime(220, now + 2.0);

      // Lowpass filter for smooth rich cinematic warmth
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(120, now);
      filter.frequency.exponentialRampToValueAtTime(800, now + 1.8);

      subGain.gain.setValueAtTime(0.01, now);
      subGain.gain.linearRampToValueAtTime(0.14, now + 0.8);
      subGain.gain.exponentialRampToValueAtTime(0.001, now + 2.2);

      subOsc.connect(filter);
      filter.connect(subGain);
      subGain.connect(this.ctx.destination);

      subOsc.start(now);
      subOsc.stop(now + 2.2);

      // 2. High-Tech Shimmering Digital Harmonic Chimes
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        if (!this.ctx) return;
        const noteOsc = this.ctx.createOscillator();
        const noteGain = this.ctx.createGain();

        noteOsc.type = "sine";
        noteOsc.frequency.setValueAtTime(freq, now + 0.4 + i * 0.18);

        noteGain.gain.setValueAtTime(0.0001, now);
        noteGain.gain.setValueAtTime(0.035, now + 0.4 + i * 0.18);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.5 + i * 0.18);

        noteOsc.connect(noteGain);
        noteGain.connect(this.ctx.destination);

        noteOsc.start(now + 0.4 + i * 0.18);
        noteOsc.stop(now + 1.5 + i * 0.18);
      });

      // 3. Final Cyber System Online Pulse (Tuned at 1.9s)
      const finishOsc = this.ctx.createOscillator();
      const finishGain = this.ctx.createGain();
      finishOsc.type = "sine";
      finishOsc.frequency.setValueAtTime(880, now + 1.9);
      finishOsc.frequency.exponentialRampToValueAtTime(1760, now + 2.2);

      finishGain.gain.setValueAtTime(0.0001, now);
      finishGain.gain.setValueAtTime(0.08, now + 1.9);
      finishGain.gain.exponentialRampToValueAtTime(0.001, now + 2.4);

      finishOsc.connect(finishGain);
      finishGain.connect(this.ctx.destination);

      finishOsc.start(now + 1.9);
      finishOsc.stop(now + 2.4);
    } catch {
      // Audio context silenced
    }
  }

  toggleSound(): boolean {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.playHover();
    }
    return this.enabled;
  }
}

export const sounds = new SoundEffectsManager();

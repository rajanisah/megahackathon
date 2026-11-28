// Web Audio API Synthesizer & Cyber Audio Manager
// Plays high-fidelity synthesized cyber effects and HTML5 audio assets

class SoundEffectsManager {
  private ctx: AudioContext | null = null;
  private currentAudio: HTMLAudioElement | null = null;
  public enabled: boolean = true;

  constructor() {
    if (typeof window !== "undefined") {
      const stored = sessionStorage.getItem("mega_sound_enabled");
      if (stored !== null) {
        this.enabled = stored === "true";
      }
    }
  }

  private initContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
    } catch {
      // Audio context silenced or blocked
    }
    return this.ctx;
  }

  /**
   * Play high-tech hover sound
   */
  playHover() {
    if (!this.enabled) return;
    try {
      const ctx = this.initContext();
      if (!ctx || ctx.state !== "running") return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1400, ctx.currentTime + 0.05);

      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch {
      // Silenced
    }
  }

  /**
   * Crisp futuristic laser click when clicking buttons
   */
  playClick() {
    if (!this.enabled) return;
    try {
      const ctx = this.initContext();
      if (!ctx || ctx.state !== "running") return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(1200, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.09);

      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.09);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.09);
    } catch {
      // Silenced
    }
  }

  /**
   * Deep cyber pulse on success / launch
   */
  playSuccess() {
    if (!this.enabled) return;
    try {
      const ctx = this.initContext();
      if (!ctx || ctx.state !== "running") return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(350, now);
      osc.frequency.exponentialRampToValueAtTime(700, now + 0.2);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(now + 0.35);
    } catch {
      // Silenced
    }
  }

  /**
   * Plays the complete 2.5s Cinematic AI Boot sequence.
   * Tries HTML5 audio first (cyber-boot.wav), with real-time Web Audio API fallback.
   * Returns a promise resolving to true if playback succeeded, or false if blocked.
   */
  async playBootSequence(): Promise<boolean> {
    if (!this.enabled) return false;

    // 1. Try HTML5 Audio element
    try {
      if (this.currentAudio) {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      }

      const audio = new Audio("/cyber-boot.wav");
      audio.volume = 0.9;
      this.currentAudio = audio;

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        await playPromise;
        return true;
      }
    } catch (e) {
      // HTML5 play blocked or file loading error, fallback to Web Audio
    }

    // 2. Fallback to Web Audio synthesis
    try {
      const ctx = this.initContext();
      if (ctx && ctx.state === "running") {
        this.playSynthesizedBoot(ctx);
        return true;
      }
    } catch {
      // Both blocked
    }

    return false;
  }

  /**
   * Web Audio synthesized futuristic cyberpunk AI intro:
   * 0.0s: Ambient deep sub atmosphere
   * 0.3s - 0.8s: High-tech electronic activation clicks
   * 0.8s - 1.6s: Rising futuristic energy synth glide
   * 1.5s - 2.2s: Logo reveal whoosh & sonic boom climax
   */
  private playSynthesizedBoot(ctx: AudioContext) {
    try {
      const now = ctx.currentTime;

      // 1. Ambient sub bass
      const subOsc = ctx.createOscillator();
      const subGain = ctx.createGain();
      subOsc.type = "sine";
      subOsc.frequency.setValueAtTime(140, now);
      subOsc.frequency.exponentialRampToValueAtTime(45, now + 0.4);
      subOsc.frequency.exponentialRampToValueAtTime(32, now + 2.2);

      subGain.gain.setValueAtTime(0.6, now);
      subGain.gain.exponentialRampToValueAtTime(0.001, now + 2.4);

      subOsc.connect(subGain);
      subGain.connect(ctx.destination);
      subOsc.start(now);
      subOsc.stop(now + 2.4);

      // 2. High-tech activation chirps
      for (let i = 0; i < 8; i++) {
        const offset = 0.28 + i * 0.1;
        const chirpOsc = ctx.createOscillator();
        const chirpGain = ctx.createGain();

        chirpOsc.type = "triangle";
        const freqs = [1100, 1600, 2200, 2800, 1400, 2000, 2600, 3200];
        chirpOsc.frequency.setValueAtTime(freqs[i % freqs.length], now + offset);

        chirpGain.gain.setValueAtTime(0.001, now);
        chirpGain.gain.setValueAtTime(0.12, now + offset);
        chirpGain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.04);

        chirpOsc.connect(chirpGain);
        chirpGain.connect(ctx.destination);

        chirpOsc.start(now + offset);
        chirpOsc.stop(now + offset + 0.045);
      }

      // 3. Rising futuristic energy synth glide
      const synthOsc = ctx.createOscillator();
      const synthGain = ctx.createGain();
      synthOsc.type = "sawtooth";
      synthOsc.frequency.setValueAtTime(130, now + 0.8);
      synthOsc.frequency.exponentialRampToValueAtTime(1046, now + 1.9); // C3 to C6

      synthGain.gain.setValueAtTime(0.001, now);
      synthGain.gain.setValueAtTime(0.15, now + 0.8);
      synthGain.gain.linearRampToValueAtTime(0.3, now + 1.6);
      synthGain.gain.exponentialRampToValueAtTime(0.001, now + 2.4);

      synthOsc.connect(synthGain);
      synthGain.connect(ctx.destination);
      synthOsc.start(now + 0.8);
      synthOsc.stop(now + 2.4);

      // 4. Climax sonic boom & logo reveal whoosh
      const climaxOsc = ctx.createOscillator();
      const climaxGain = ctx.createGain();
      climaxOsc.type = "triangle";
      climaxOsc.frequency.setValueAtTime(750, now + 1.5);
      climaxOsc.frequency.exponentialRampToValueAtTime(1500, now + 1.8);

      climaxGain.gain.setValueAtTime(0.001, now);
      climaxGain.gain.setValueAtTime(0.35, now + 1.5);
      climaxGain.gain.exponentialRampToValueAtTime(0.001, now + 2.5);

      climaxOsc.connect(climaxGain);
      climaxGain.connect(ctx.destination);
      climaxOsc.start(now + 1.5);
      climaxOsc.stop(now + 2.5);
    } catch {
      // Ignore
    }
  }

  toggleSound(): boolean {
    this.enabled = !this.enabled;
    if (typeof window !== "undefined") {
      sessionStorage.setItem("mega_sound_enabled", String(this.enabled));
    }
    if (!this.enabled && this.currentAudio) {
      this.currentAudio.pause();
    }
    if (this.enabled) {
      this.playClick();
    }
    return this.enabled;
  }

  stopAll() {
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio = null;
    }
  }
}

export const sounds = new SoundEffectsManager();

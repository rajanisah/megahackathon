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
  /**
   * Loud Cinematic Cyberpunk AI Hacking & Loading Audio
   * Booming sub-bass drop, heavy cyber distortion, data telemetry bursts, and resonant laser sweep
   */
  playBootSequence() {
    if (!this.enabled) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;

      // 1. MASSIVE SUB DROP & HEAVY BASS IMPACT (Booming 808-style hit)
      const bassOsc = this.ctx.createOscillator();
      const bassGain = this.ctx.createGain();

      bassOsc.type = "sine";
      bassOsc.frequency.setValueAtTime(160, now);
      bassOsc.frequency.exponentialRampToValueAtTime(35, now + 0.45);
      bassOsc.frequency.exponentialRampToValueAtTime(28, now + 2.2);

      bassGain.gain.setValueAtTime(0.7, now);
      bassGain.gain.exponentialRampToValueAtTime(0.001, now + 2.4);

      bassOsc.connect(bassGain);
      bassGain.connect(this.ctx.destination);

      bassOsc.start(now);
      bassOsc.stop(now + 2.4);

      // 2. INDUSTRIAL DISTORTION / POWER SWELL DRONE
      const droneOsc = this.ctx.createOscillator();
      const droneGain = this.ctx.createGain();
      const droneFilter = this.ctx.createBiquadFilter();

      droneOsc.type = "sawtooth";
      droneOsc.frequency.setValueAtTime(55, now);
      droneOsc.frequency.linearRampToValueAtTime(110, now + 1.2);
      droneOsc.frequency.linearRampToValueAtTime(220, now + 2.2);

      droneFilter.type = "bandpass";
      droneFilter.frequency.setValueAtTime(200, now);
      droneFilter.frequency.exponentialRampToValueAtTime(1200, now + 2.0);
      droneFilter.Q.setValueAtTime(3.5, now);

      droneGain.gain.setValueAtTime(0.05, now);
      droneGain.gain.linearRampToValueAtTime(0.35, now + 1.2);
      droneGain.gain.exponentialRampToValueAtTime(0.001, now + 2.3);

      droneOsc.connect(droneFilter);
      droneFilter.connect(droneGain);
      droneGain.connect(this.ctx.destination);

      droneOsc.start(now);
      droneOsc.stop(now + 2.3);

      // 3. RAPID CYBER HACKING DATA TELEMETRY (Rhythmic digital clicks & bleeps)
      for (let i = 0; i < 14; i++) {
        const timeOffset = 0.2 + i * 0.12;
        const clickOsc = this.ctx.createOscillator();
        const clickGain = this.ctx.createGain();

        clickOsc.type = i % 2 === 0 ? "square" : "triangle";
        const freqs = [1200, 1800, 2400, 3200, 950, 1500, 2800];
        clickOsc.frequency.setValueAtTime(freqs[i % freqs.length], now + timeOffset);

        clickGain.gain.setValueAtTime(0.001, now);
        clickGain.gain.setValueAtTime(0.12, now + timeOffset);
        clickGain.gain.exponentialRampToValueAtTime(0.0001, now + timeOffset + 0.045);

        clickOsc.connect(clickGain);
        clickGain.connect(this.ctx.destination);

        clickOsc.start(now + timeOffset);
        clickOsc.stop(now + timeOffset + 0.05);
      }

      // 4. SCI-FI LASER SWEEP & POWER CHARGE (Dramatic upward laser riser)
      const sweepOsc = this.ctx.createOscillator();
      const sweepGain = this.ctx.createGain();

      sweepOsc.type = "sawtooth";
      sweepOsc.frequency.setValueAtTime(250, now + 0.8);
      sweepOsc.frequency.exponentialRampToValueAtTime(2400, now + 2.1);

      sweepGain.gain.setValueAtTime(0.001, now);
      sweepGain.gain.setValueAtTime(0.18, now + 0.8);
      sweepGain.gain.linearRampToValueAtTime(0.3, now + 1.9);
      sweepGain.gain.exponentialRampToValueAtTime(0.001, now + 2.4);

      sweepOsc.connect(sweepGain);
      sweepGain.connect(this.ctx.destination);

      sweepOsc.start(now + 0.8);
      sweepOsc.stop(now + 2.4);

      // 5. FINAL "SYSTEM ONLINE" SONIC BOOM CLIMAX (at 2.0s mark)
      const climaxOsc = this.ctx.createOscillator();
      const climaxGain = this.ctx.createGain();

      climaxOsc.type = "triangle";
      climaxOsc.frequency.setValueAtTime(880, now + 2.0);
      climaxOsc.frequency.exponentialRampToValueAtTime(1760, now + 2.3);

      climaxGain.gain.setValueAtTime(0.001, now);
      climaxGain.gain.setValueAtTime(0.35, now + 2.0);
      climaxGain.gain.exponentialRampToValueAtTime(0.001, now + 2.6);

      climaxOsc.connect(climaxGain);
      climaxGain.connect(this.ctx.destination);

      climaxOsc.start(now + 2.0);
      climaxOsc.stop(now + 2.6);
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

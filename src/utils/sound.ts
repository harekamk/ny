/**
 * Lightweight Web Audio synthesizer for gentle storybook chimes & sound effects.
 * Zero external files required — unlocks seamlessly on the first user tap.
 */
class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  private ensureContext(): AudioContext | null {
    if (this.muted) {
      return null;
    }
    if (typeof window === 'undefined') {
      return null;
    }
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) {
      return null;
    }
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private playTone(
    freq: number,
    startOffset: number,
    duration: number,
    volume = 0.08,
    type: OscillatorType = 'sine',
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  public playEnvelopeOpen(): void {
    // Gentle rising music-box sparkle
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      this.playTone(n, i * 0.075, 0.55, 0.065, 'triangle');
    });
  }

  public playLightsOn(): void {
    // Soft click + warm radiant major-9th swell
    this.playTone(220, 0, 0.08, 0.07, 'square');
    const chord = [261.63, 329.63, 392.0, 493.88, 587.33];
    chord.forEach((n, i) => {
      this.playTone(n, 0.05 + i * 0.06, 1.0, 0.055, 'sine');
    });
  }

  public playSliceTick(): void {
    this.playTone(880 + Math.random() * 240, 0, 0.06, 0.02, 'triangle');
  }

  public playCakeCutCelebration(): void {
    // Cheerful celebratory arpeggio + sparkle overtones
    const fanfare = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
    fanfare.forEach((n, i) => {
      this.playTone(n, i * 0.065, 0.72, 0.07, 'triangle');
    });
  }

  public playWishStar(): void {
    // Dreamy twinkling celesta cascade
    const notes = [783.99, 987.77, 1174.66, 1567.98, 1975.53];
    notes.forEach((n, i) => {
      this.playTone(n, i * 0.11, 0.9, 0.05, 'sine');
    });
  }

  public playSoftPop(): void {
    this.playTone(620, 0, 0.09, 0.05, 'sine');
    this.playTone(880, 0.03, 0.12, 0.04, 'triangle');
  }

  public playFinaleChord(): void {
    const chord = [392.0, 493.88, 587.33, 783.99, 987.77, 1174.66];
    chord.forEach((n, i) => {
      this.playTone(n, i * 0.09, 1.4, 0.055, 'triangle');
    });
  }
}

export const soundEngine = new SoundEngine();

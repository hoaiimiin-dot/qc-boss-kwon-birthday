export type BgmMood = 'none' | 'office' | 'panic' | 'emotional' | 'birthday';

class AudioManager {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private isUnlocked: boolean = false;
  private currentMood: BgmMood = 'none';
  private bgmTimer: number | null = null;
  private stepIndex: number = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlock(): void {
    this.isUnlocked = true;
    this.ensureContext();
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (muted) {
      this.stopBgmTimer();
    } else if (this.isUnlocked && this.currentMood !== 'none') {
      const mood = this.currentMood;
      this.currentMood = 'none';
      this.playBGM(mood);
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume: number = 0.08,
    delay: number = 0,
    slideToFreq?: number
  ): void {
    if (this.isMuted || !this.isUnlocked) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const startTime = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    if (slideToFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideToFreq), startTime + duration);
    }

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  public playClick(): void {
    this.playTone(660, 0.07, 'triangle', 0.09);
    this.playTone(880, 0.06, 'sine', 0.06, 0.03);
  }

  public playPop(): void {
    this.playTone(380, 0.08, 'sine', 0.1, 0, 720);
  }

  public playStamp(): void {
    this.playTone(140, 0.18, 'square', 0.14, 0, 48);
    this.playTone(90, 0.22, 'triangle', 0.18, 0.02, 36);
  }

  public playAlarm(): void {
    for (let i = 0; i < 3; i++) {
      this.playTone(880, 0.14, 'sawtooth', 0.06, i * 0.22);
      this.playTone(640, 0.14, 'sawtooth', 0.06, i * 0.22 + 0.1);
    }
  }

  public playTyping(): void {
    const freqs = [420, 510, 460, 580, 490];
    freqs.forEach((f, idx) => {
      this.playTone(f, 0.035, 'square', 0.04, idx * 0.06);
    });
  }

  public playExcelError(): void {
    this.playTone(320, 0.12, 'sawtooth', 0.09, 0, 180);
    this.playTone(210, 0.26, 'sawtooth', 0.1, 0.11, 130);
  }

  public playPhoneRing(): void {
    for (let i = 0; i < 4; i++) {
      this.playTone(1150, 0.07, 'triangle', 0.08, i * 0.11);
      this.playTone(1420, 0.07, 'triangle', 0.08, i * 0.11 + 0.05);
    }
  }

  public playMeetingDoor(): void {
    this.playTone(523.25, 0.18, 'triangle', 0.09, 0);
    this.playTone(659.25, 0.22, 'triangle', 0.09, 0.14);
    this.playTone(783.99, 0.35, 'sine', 0.09, 0.28);
  }

  public playMemeWrong(): void {
    // Classic comedic descending wah-wah-waaah
    this.playTone(392, 0.16, 'sawtooth', 0.07, 0, 370);
    this.playTone(370, 0.16, 'sawtooth', 0.07, 0.18, 349);
    this.playTone(349, 0.16, 'sawtooth', 0.07, 0.36, 330);
    this.playTone(311, 0.42, 'sawtooth', 0.08, 0.54, 240);
  }

  public playBirthdayChime(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      this.playTone(n, 0.28, 'triangle', 0.1, i * 0.1);
    });
  }

  private stopBgmTimer(): void {
    if (this.bgmTimer !== null) {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  public playBGM(mood: BgmMood): void {
    if (this.currentMood === mood && this.bgmTimer !== null) return;
    this.currentMood = mood;
    this.stopBgmTimer();
    this.stepIndex = 0;

    if (mood === 'none' || this.isMuted || !this.isUnlocked) return;

    const melodies: Record<Exclude<BgmMood, 'none'>, { notes: number[]; tempoMs: number; wave: OscillatorType; vol: number }> = {
      office: {
        // Cheerful bouncy pastel office loop
        notes: [523, 0, 659, 587, 523, 0, 784, 659, 587, 0, 659, 523, 440, 494, 523, 0],
        tempoMs: 240,
        wave: 'triangle',
        vol: 0.035,
      },
      panic: {
        // Fast deadline energy loop
        notes: [587, 659, 698, 659, 587, 784, 698, 659, 587, 523, 587, 659, 880, 784, 698, 659],
        tempoMs: 165,
        wave: 'square',
        vol: 0.025,
      },
      emotional: {
        // Warm music-box melody
        notes: [523, 659, 784, 659, 880, 784, 659, 0, 587, 698, 880, 784, 659, 587, 523, 0],
        tempoMs: 360,
        wave: 'sine',
        vol: 0.045,
      },
      birthday: {
        // Happy Birthday melody (C major)
        notes: [
          392, 392, 440, 392, 523, 494, 0,
          392, 392, 440, 392, 587, 523, 0,
          392, 392, 784, 659, 523, 494, 440, 0,
          698, 698, 659, 523, 587, 523, 0, 0,
        ],
        tempoMs: 310,
        wave: 'triangle',
        vol: 0.055,
      },
    };

    const config = melodies[mood];
    this.bgmTimer = window.setInterval(() => {
      if (this.isMuted || !this.isUnlocked) return;
      const note = config.notes[this.stepIndex % config.notes.length];
      if (note > 0) {
        this.playTone(note, (config.tempoMs / 1000) * 0.85, config.wave, config.vol);
      }
      this.stepIndex++;
    }, config.tempoMs);
  }
}

export const audioManager = new AudioManager();

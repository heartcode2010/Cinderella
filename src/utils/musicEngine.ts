// Dreamy procedural felt-piano & warm ambient pad synthesizer using Web Audio API.
// Avoids fragile external audio URLs and respects browser autoplay rules (user-gesture only).

class RomanticPianoEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private dryGain: GainNode | null = null;
  private wetGain: GainNode | null = null;
  private schedulerTimer: number | null = null;
  private step = 0;
  private isPlaying = false;
  private isMuted = false;

  // Romantic waltz / ballad chord progression in F major (frequencies in Hz)
  // Fmaj7 -> Dm9 -> Bbmaj7 -> C6/9
  private readonly chords: number[][] = [
    [174.61, 220.0, 261.63, 329.63, 392.0], // Fmaj9
    [146.83, 220.0, 261.63, 329.63, 349.23], // Dm9
    [116.54, 174.61, 220.0, 293.66, 349.23], // Bbmaj7
    [130.81, 196.0, 246.94, 293.66, 329.63], // C6/9 feel
  ];

  // Delicate high-register music-box / felt-piano melody notes (0 = rest)
  private readonly melody: number[] = [
    523.25, 0, 659.25, 587.33, 0, 523.25,
    440.0, 0, 523.25, 587.33, 0, 440.0,
    587.33, 0, 698.46, 659.25, 0, 587.33,
    523.25, 0, 440.0, 392.0, 0, 0,
  ];

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0;
      this.masterGain.connect(this.ctx.destination);

      this.dryGain = this.ctx.createGain();
      this.dryGain.gain.value = 0.65;
      this.dryGain.connect(this.masterGain);

      this.wetGain = this.ctx.createGain();
      this.wetGain.gain.value = 0.45;
      this.wetGain.connect(this.masterGain);

      this.reverbNode = this.createImpulseReverb(this.ctx, 3.2, 2.6);
      this.reverbNode.connect(this.wetGain);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  private createImpulseReverb(ctx: AudioContext, duration: number, decay: number): ConvolverNode {
    const rate = ctx.sampleRate;
    const length = rate * duration;
    const impulse = ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const envelope = Math.pow(1 - i / length, decay);
        data[i] = (Math.random() * 2 - 1) * envelope * 0.6;
      }
    }
    const convolver = ctx.createConvolver();
    convolver.buffer = impulse;
    return convolver;
  }

  private playPianoNote(freq: number, duration: number, velocity: number, isWarmPad = false) {
    if (!this.ctx || !this.dryGain || !this.reverbNode) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const oscOver = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = isWarmPad ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    // Subtle soft harmonic overtone for felt-piano character
    oscOver.type = 'sine';
    oscOver.frequency.setValueAtTime(freq * 2, now);
    const overGain = this.ctx.createGain();
    overGain.gain.value = isWarmPad ? 0.08 : 0.16;

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(isWarmPad ? 620 : 1250, now);
    filter.frequency.exponentialRampToValueAtTime(340, now + duration);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(velocity, now + (isWarmPad ? 0.65 : 0.035));
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    oscOver.connect(overGain);
    overGain.connect(filter);
    filter.connect(env);

    env.connect(this.dryGain);
    env.connect(this.reverbNode);

    osc.start(now);
    oscOver.start(now);
    osc.stop(now + duration + 0.08);
    oscOver.stop(now + duration + 0.08);
  }

  private tick() {
    if (!this.isPlaying) return;
    const barStep = this.step % 6;
    const chordIndex = Math.floor(this.step / 6) % this.chords.length;
    const chord = this.chords[chordIndex];

    // On downbeat, bloom the soft root & fifth pad
    if (barStep === 0) {
      this.playPianoNote(chord[0], 4.8, 0.08, true);
      this.playPianoNote(chord[1], 4.6, 0.055, true);
    }

    // Gentle arpeggiated piano roll
    const arpOrder = [0, 2, 3, 4, 3, 2];
    const arpNote = chord[arpOrder[barStep] % chord.length];
    this.playPianoNote(arpNote, 2.9, barStep === 0 ? 0.09 : 0.058, false);

    // Delicate top melody line
    const melFreq = this.melody[this.step % this.melody.length];
    if (melFreq > 0) {
      this.playPianoNote(melFreq, 2.4, 0.065, false);
    }

    this.step = (this.step + 1) % 24;
  }

  public start() {
    this.ensureContext();
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.fadeMaster(this.isMuted ? 0 : 0.42, 1.2);
    this.tick();
    // 620ms per eighth/waltz pulse feels like a slow, tender romantic ballad
    this.schedulerTimer = window.setInterval(() => this.tick(), 640);
  }

  public pause() {
    this.isPlaying = false;
    if (this.schedulerTimer !== null) {
      clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    this.fadeMaster(0, 0.45);
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.isPlaying) {
      this.fadeMaster(muted ? 0 : 0.42, 0.35);
    }
  }

  private fadeMaster(target: number, duration: number) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(target, now + duration);
  }

  public playChime(type: 'clue' | 'unlock' = 'clue') {
    if (this.isMuted) return;
    try {
      this.ensureContext();
      if (!this.ctx || !this.dryGain || !this.reverbNode) return;
      const notes =
        type === 'unlock'
          ? [523.25, 659.25, 783.99, 1046.5]
          : [587.33, 739.99, 880.0];
      notes.forEach((freq, i) => {
        window.setTimeout(() => {
          this.playPianoNote(freq, type === 'unlock' ? 2.6 : 1.5, type === 'unlock' ? 0.11 : 0.08, false);
        }, i * (type === 'unlock' ? 140 : 95));
      });
    } catch {
      // Gracefully ignore audio errors if blocked before gesture
    }
  }

  public getPlayingState() {
    return this.isPlaying;
  }
}

export const musicEngine = new RomanticPianoEngine();

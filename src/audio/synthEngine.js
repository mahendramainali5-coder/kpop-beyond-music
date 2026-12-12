// Original Educational Web Audio Engine — Zero external samples, zero copyrighted melodies.
// Uses a standard lookahead scheduler (25ms interval, 100ms lookahead) for stable timing.

const BASS_NOTES = [
  130.81, 0, 130.81, 0,
  164.81, 0, 146.83, 0,
  110.00, 0, 110.00, 0,
  146.83, 0, 196.00, 0,
]; // Original C3-E3-D3-A2-D3-G3 groove

const MELODY_NOTES = [
  523.25, 0, 659.25, 0,
  783.99, 659.25, 587.33, 0,
  440.00, 0, 523.25, 0,
  587.33, 659.25, 523.25, 0,
]; // Original C-major pentatonic educational motif

export function createDefaultPattern() {
  return {
    kick:   [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0],
    snare:  [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    hat:    [1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1],
    bass:   [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
    melody: [1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0],
  };
}

class KpopLabAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.analyser = null;
    this.noiseBuffer = null;

    this.bpm = 118;
    this.masterVolume = 0.75;
    this.isPlaying = false;
    this.currentStep = 0;
    this.nextNoteTime = 0;
    this.timerId = null;

    this.pattern = createDefaultPattern();
    this.tracks = {
      kick: { volume: 0.9, muted: false },
      snare: { volume: 0.75, muted: false },
      hat: { volume: 0.55, muted: false },
      bass: { volume: 0.75, muted: false },
      melody: { volume: 0.65, muted: false },
    };
    this.stepListeners = new Set();
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.masterVolume;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 128;
      this.analyser.smoothingTimeConstant = 0.75;

      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);

      // Reusable 0.5s white noise buffer for snare & hi-hat
      const len = Math.floor(this.ctx.sampleRate * 0.5);
      this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  onStep(fn) {
    this.stepListeners.add(fn);
    return () => this.stepListeners.delete(fn);
  }

  emitStep(step) {
    this.stepListeners.forEach((fn) => fn(step));
  }

  setBpm(val) {
    this.bpm = Math.max(70, Math.min(165, Number(val) || 118));
  }

  setMasterVolume(val) {
    this.masterVolume = Math.max(0, Math.min(1, Number(val)));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.masterVolume, this.ctx.currentTime, 0.02);
    }
  }

  setTrackState(name, patch) {
    this.tracks[name] = { ...this.tracks[name], ...patch };
  }

  setPattern(newPattern) {
    this.pattern = newPattern;
  }

  triggerKick(time, gainVal = 0.9) {
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(148, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.13);
    g.gain.setValueAtTime(gainVal, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.24);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.25);
  }

  triggerSnare(time, gainVal = 0.75) {
    // Filtered noise burst
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1800;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gainVal * 0.75, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.16);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);
    src.start(time);
    src.stop(time + 0.17);

    // Body tone
    const osc = this.ctx.createOscillator();
    const og = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(190, time);
    osc.frequency.exponentialRampToValueAtTime(95, time + 0.08);
    og.gain.setValueAtTime(gainVal * 0.45, time);
    og.gain.exponentialRampToValueAtTime(0.001, time + 0.1);
    osc.connect(og);
    og.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.11);
  }

  triggerHat(time, gainVal = 0.55) {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 7200;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gainVal * 0.38, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.055);
    src.connect(hp);
    hp.connect(g);
    g.connect(this.masterGain);
    src.start(time);
    src.stop(time + 0.06);
  }

  triggerClap(time, gainVal = 0.7) {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1250;
    bp.Q.value = 1.4;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.01, time);
    g.gain.linearRampToValueAtTime(gainVal * 0.7, time + 0.012);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.19);
    src.connect(bp);
    bp.connect(g);
    g.connect(this.masterGain);
    src.start(time);
    src.stop(time + 0.2);
  }

  triggerBass(time, freq, gainVal = 0.75) {
    if (!freq) return;
    const osc = this.ctx.createOscillator();
    const lp = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, time);
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(620, time);
    lp.frequency.exponentialRampToValueAtTime(210, time + 0.18);
    g.gain.setValueAtTime(gainVal * 0.36, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.21);
    osc.connect(lp);
    lp.connect(g);
    g.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.22);
  }

  triggerMelody(time, freq, gainVal = 0.65, duration = 0.22) {
    if (!freq) return;
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, time);
    g.gain.setValueAtTime(0.001, time);
    g.gain.linearRampToValueAtTime(gainVal * 0.3, time + 0.012);
    g.gain.exponentialRampToValueAtTime(0.001, time + duration);

    const g2 = this.ctx.createGain();
    g2.gain.value = 0.22;

    osc.connect(g);
    osc2.connect(g2);
    g2.connect(g);
    g.connect(this.masterGain);
    osc.start(time);
    osc2.start(time);
    osc.stop(time + duration + 0.02);
    osc2.stop(time + duration + 0.02);
  }

  playPianoNote(freq) {
    this.ensureContext();
    this.triggerMelody(this.ctx.currentTime, freq, 0.72, 0.34);
  }

  playPad(type) {
    this.ensureContext();
    const t = this.ctx.currentTime;
    if (type === 'kick') this.triggerKick(t, 0.9);
    else if (type === 'snare') this.triggerSnare(t, 0.8);
    else if (type === 'hat') this.triggerHat(t, 0.65);
    else if (type === 'clap') this.triggerClap(t, 0.75);
  }

  scheduleStep(step, time) {
    const p = this.pattern;
    const tr = this.tracks;
    if (p.kick[step] && !tr.kick.muted) this.triggerKick(time, tr.kick.volume);
    if (p.snare[step] && !tr.snare.muted) this.triggerSnare(time, tr.snare.volume);
    if (p.hat[step] && !tr.hat.muted) this.triggerHat(time, tr.hat.volume);
    if (p.bass[step] && !tr.bass.muted) {
      this.triggerBass(time, BASS_NOTES[step], tr.bass.volume);
    }
    if (p.melody[step] && !tr.melody.muted) {
      this.triggerMelody(time, MELODY_NOTES[step], tr.melody.volume);
    }
  }

  scheduler() {
    const secondsPer16th = 60.0 / this.bpm / 4;
    while (this.nextNoteTime < this.ctx.currentTime + 0.1) {
      this.scheduleStep(this.currentStep, this.nextNoteTime);
      const stepToEmit = this.currentStep;
      const delayMs = Math.max(0, (this.nextNoteTime - this.ctx.currentTime) * 1000);
      setTimeout(() => {
        if (this.isPlaying) this.emitStep(stepToEmit);
      }, delayMs);
      this.nextNoteTime += secondsPer16th;
      this.currentStep = (this.currentStep + 1) % 16;
    }
  }

  start() {
    this.ensureContext();
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.currentStep = 0;
    this.nextNoteTime = this.ctx.currentTime + 0.04;
    this.timerId = setInterval(() => this.scheduler(), 25);
  }

  stop() {
    this.isPlaying = false;
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    this.emitStep(-1);
  }

  getFrequencyData(targetArray) {
    if (!this.analyser) return false;
    this.analyser.getByteFrequencyData(targetArray);
    return true;
  }
}

export const synthEngine = new KpopLabAudioEngine();

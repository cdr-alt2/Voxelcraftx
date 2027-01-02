export class SoundManager {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  unlock() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }

  playTone(freqStart, freqEnd, duration, type = 'sine', gainVal = 0.12) {
    if (this.muted) return;
    this.unlock();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);

    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  playNoise(duration, filterFreq, gainVal = 0.14) {
    if (this.muted) return;
    this.unlock();
    const now = this.ctx.currentTime;
    const bufferSize = Math.floor(this.ctx.sampleRate * duration);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

    const src = this.ctx.createBufferSource();
    src.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = filterFreq;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    src.start(now);
  }

  playBreak(blockId) {
    const pitch = blockId === 3 || blockId >= 9 ? 420 : blockId === 6 ? 1100 : 680;
    this.playNoise(0.11, pitch, 0.18);
    this.playTone(150, 65, 0.08, 'triangle', 0.12);
  }

  playPlace(blockId) {
    const pitch = blockId === 3 || blockId >= 9 ? 240 : 180;
    this.playTone(pitch, pitch * 0.6, 0.07, 'square', 0.09);
  }

  playStep(inWater) {
    if (inWater) {
      this.playNoise(0.09, 520, 0.08);
    } else {
      this.playNoise(0.05, 850, 0.045);
    }
  }

  playPickup() {
    this.playTone(580, 980, 0.09, 'sine', 0.1);
  }

  playBowShoot() {
    this.playTone(420, 140, 0.14, 'triangle', 0.12);
    this.playNoise(0.08, 1800, 0.09);
  }

  playFuse() {
    this.playNoise(0.55, 2800, 0.14);
    this.playTone(900, 1450, 0.45, 'sawtooth', 0.04);
  }

  playExplosion() {
    this.playNoise(0.65, 160, 0.35);
    this.playNoise(0.45, 420, 0.25);
    this.playTone(110, 26, 0.55, 'sawtooth', 0.24);
  }

  playHurt() {
    this.playTone(210, 95, 0.12, 'sawtooth', 0.14);
    this.playNoise(0.09, 520, 0.12);
  }

  playDoor() {
    this.playTone(220, 140, 0.09, 'triangle', 0.14);
    this.playNoise(0.07, 650, 0.1);
  }
}

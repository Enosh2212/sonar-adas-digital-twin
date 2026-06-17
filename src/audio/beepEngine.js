export class BeepEngine {
  constructor() {
    this.enabled = false;
    this.context = null;
    this.lastBeepAt = 0;
    this.oscillator = null;
    this.gain = null;
    this.continuousMode = false;
  }

  async enable() {
    this.context = this.context || new AudioContext();
    if (this.context.state === "suspended") await this.context.resume();
    this.enabled = true;
  }

  disable() {
    this.enabled = false;
    this.stopContinuous();
  }

  update(mode, now = performance.now()) {
    if (!this.enabled || !this.context) return;

    if (mode === "OFF") {
      this.stopContinuous();
      return;
    }

    if (mode === "CONTINUOUS") {
      this.startContinuous();
      return;
    }

    this.stopContinuous();
    const interval = mode === "FAST_BEEP" ? 260 : 900;
    const duration = mode === "FAST_BEEP" ? 90 : 140;
    if (now - this.lastBeepAt > interval) {
      this.lastBeepAt = now;
      this.playTone(duration, mode === "FAST_BEEP" ? 960 : 720);
    }
  }

  playTone(durationMs, frequency) {
    const osc = this.context.createOscillator();
    const gain = this.context.createGain();
    osc.type = "square";
    osc.frequency.value = frequency;
    gain.gain.value = 0.035;
    osc.connect(gain);
    gain.connect(this.context.destination);
    osc.start();
    gain.gain.exponentialRampToValueAtTime(0.0001, this.context.currentTime + durationMs / 1000);
    osc.stop(this.context.currentTime + durationMs / 1000);
  }

  startContinuous() {
    if (this.continuousMode) return;
    this.continuousMode = true;
    this.oscillator = this.context.createOscillator();
    this.gain = this.context.createGain();
    this.oscillator.type = "sawtooth";
    this.oscillator.frequency.value = 1040;
    this.gain.gain.value = 0.025;
    this.oscillator.connect(this.gain);
    this.gain.connect(this.context.destination);
    this.oscillator.start();
  }

  stopContinuous() {
    if (!this.continuousMode) return;
    this.continuousMode = false;
    try {
      this.gain.gain.exponentialRampToValueAtTime(0.0001, this.context.currentTime + 0.05);
      this.oscillator.stop(this.context.currentTime + 0.06);
    } catch (_err) {
      // Audio nodes may already be stopped; ignoring keeps UI simulation stable.
    }
    this.oscillator = null;
    this.gain = null;
  }
}

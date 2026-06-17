export class BuzzerController {
  constructor() {
    this.mode = "OFF";
  }

  setMode(mode) {
    this.mode = mode;
  }

  getPattern() {
    const patterns = {
      OFF: { intervalMs: 0, dutyCycle: 0, label: "OFF" },
      SLOW_BEEP: { intervalMs: 900, dutyCycle: 0.35, label: "SLOW BEEP" },
      FAST_BEEP: { intervalMs: 260, dutyCycle: 0.52, label: "FAST BEEP" },
      CONTINUOUS: { intervalMs: 1, dutyCycle: 1, label: "CONTINUOUS" }
    };
    return patterns[this.mode] || patterns.OFF;
  }
}

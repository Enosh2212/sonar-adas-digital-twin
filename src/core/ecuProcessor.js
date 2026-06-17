export class ECUProcessor {
  constructor({ windowSize = 7 } = {}) {
    this.windowSize = windowSize;
    this.buffers = new Map();
  }

  push(sensorId, rawDistanceCm) {
    const buffer = this.buffers.get(sensorId) || [];
    buffer.push(Number(rawDistanceCm));
    if (buffer.length > this.windowSize) buffer.shift();
    this.buffers.set(sensorId, buffer);
    return this.getFiltered(sensorId);
  }

  getFiltered(sensorId) {
    const buffer = this.buffers.get(sensorId) || [];
    if (!buffer.length) return 0;
    const sorted = [...buffer].sort((a, b) => a - b);
    return sorted[Math.floor(sorted.length / 2)];
  }

  reset() {
    this.buffers.clear();
  }
}

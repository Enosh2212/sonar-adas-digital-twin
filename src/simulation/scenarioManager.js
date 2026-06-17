export class ScenarioManager {
  constructor({ vehicle, obstacle, sensor, noiseLevelCm = 8 }) {
    this.vehicle = vehicle;
    this.obstacle = obstacle;
    this.sensor = sensor;
    this.noiseLevelCm = noiseLevelCm;
    this.paused = false;
    this.time = 0;
    this.lastAutoMove = 0;
    this.autoApproach = true;
  }

  setNoise(noiseLevelCm) {
    this.noiseLevelCm = Number(noiseLevelCm);
  }

  setPaused(paused) {
    this.paused = paused;
  }

  reset() {
    this.time = 0;
    this.lastAutoMove = 0;
    this.obstacle.setDistance(220);
    this.vehicle.setSpeed(40);
    this.noiseLevelCm = 8;
    this.sensor.setRange(450);
  }

  update(deltaMs) {
    if (this.paused) return;
    this.time += deltaMs;

    if (this.autoApproach && this.time - this.lastAutoMove > 160) {
      this.lastAutoMove = this.time;
      const step = Math.max(0.05, this.vehicle.speedKmph / 500);
      const next = this.obstacle.distanceCm - step;
      if (next < 28) this.obstacle.setDistance(450);
      else this.obstacle.setDistance(next);
    }
  }
}

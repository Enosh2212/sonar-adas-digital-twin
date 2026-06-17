export class VehicleModel {
  constructor({ speedKmph = 40 } = {}) {
    this.speedKmph = speedKmph;
    this.lengthM = 4.2;
    this.sensorOffsetCm = 18;
  }

  setSpeed(speedKmph) {
    this.speedKmph = Number(speedKmph);
  }

  getSpeedMs() {
    return this.speedKmph / 3.6;
  }
}

const SPEED_OF_SOUND_CM_PER_MICROSECOND = 0.0343;

export class UltrasonicSensor {
  constructor({ sensorId = "front_center", maxRangeCm = 450 } = {}) {
    this.sensorId = sensorId;
    this.maxRangeCm = maxRangeCm;
    this.frequencyKhz = 40;
  }

  setRange(maxRangeCm) {
    this.maxRangeCm = Number(maxRangeCm);
  }

  calculateEchoTime(distanceCm) {
    const clampedDistance = Math.min(Math.max(distanceCm, 0), this.maxRangeCm);
    return (clampedDistance * 2) / SPEED_OF_SOUND_CM_PER_MICROSECOND;
  }

  calculateDistanceFromEcho(echoTimeMicroseconds) {
    return (echoTimeMicroseconds * SPEED_OF_SOUND_CM_PER_MICROSECOND) / 2;
  }

  sample(environmentDistanceCm) {
    const inRange = environmentDistanceCm <= this.maxRangeCm;
    const targetDistance = inRange ? environmentDistanceCm : this.maxRangeCm;
    const echoTimeMicroseconds = this.calculateEchoTime(targetDistance);

    return {
      sensorId: this.sensorId,
      frequencyKhz: this.frequencyKhz,
      maxRangeCm: this.maxRangeCm,
      inRange,
      echoTimeMicroseconds,
      idealDistanceCm: this.calculateDistanceFromEcho(echoTimeMicroseconds)
    };
  }
}

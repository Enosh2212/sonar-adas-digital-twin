export class ObstacleModel {
  constructor({ distanceCm = 220 } = {}) {
    this.distanceCm = distanceCm;
  }

  setDistance(distanceCm) {
    this.distanceCm = Number(distanceCm);
  }
}

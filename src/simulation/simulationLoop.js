import { generateBurstReadings } from "../core/sensorNoise.js";
import { getAlertDecision } from "../core/alertDecisionEngine.js";

export class SimulationLoop {
  constructor({ vehicle, obstacle, sensor, ecu, buzzer, telemetry, scenario }) {
    this.vehicle = vehicle;
    this.obstacle = obstacle;
    this.sensor = sensor;
    this.ecu = ecu;
    this.buzzer = buzzer;
    this.telemetry = telemetry;
    this.scenario = scenario;
    this.lastFrame = performance.now();
    this.lastTelemetry = 0;
    this.currentPacket = null;
  }

  tick(now = performance.now()) {
    const deltaMs = Math.min(50, now - this.lastFrame);
    this.lastFrame = now;
    this.scenario.update(deltaMs);

    if (now - this.lastTelemetry > 180) {
      this.lastTelemetry = now;
      this.currentPacket = this.generateTelemetry(now);
      this.telemetry.publish(this.currentPacket);
    }

    return { deltaMs, packet: this.currentPacket };
  }

  generateTelemetry(now) {
    const sensorSample = this.sensor.sample(this.obstacle.distanceCm);
    const burst = generateBurstReadings(sensorSample.idealDistanceCm, this.scenario.noiseLevelCm, 5);
    const rawDistanceCm = burst[burst.length - 1];
    const filteredDistanceCm = this.ecu.push(this.sensor.sensorId, rawDistanceCm);
    const decision = getAlertDecision(filteredDistanceCm, this.vehicle.speedKmph);
    this.buzzer.setMode(decision.buzzerMode);

    return {
      timestamp: new Date().toISOString(),
      frameTimeMs: Math.round(now),
      sensorId: sensorSample.sensorId,
      sensorFrequencyKhz: sensorSample.frequencyKhz,
      sensorRangeCm: sensorSample.maxRangeCm,
      rawDistanceCm: round(rawDistanceCm, 1),
      filteredDistanceCm: round(filteredDistanceCm, 1),
      idealDistanceCm: round(sensorSample.idealDistanceCm, 1),
      echoTimeMicroseconds: round(sensorSample.echoTimeMicroseconds, 1),
      vehicleSpeedKmph: Math.round(this.vehicle.speedKmph),
      ttcSec: Number.isFinite(decision.ttcSec) ? round(decision.ttcSec, 2) : "∞",
      alertState: decision.state,
      alertSeverity: decision.severity,
      buzzerMode: decision.buzzerMode,
      buzzerPattern: this.buzzer.getPattern(),
      recommendation: decision.recommendation,
      description: decision.description
    };
  }
}

function round(value, digits = 1) {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

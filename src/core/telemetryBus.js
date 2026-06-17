export class TelemetryBus {
  constructor({ maxEntries = 80 } = {}) {
    this.maxEntries = maxEntries;
    this.entries = [];
  }

  publish(packet) {
    this.entries.unshift(packet);
    if (this.entries.length > this.maxEntries) this.entries.pop();
  }

  latest(limit = 10) {
    return this.entries.slice(0, limit);
  }

  toCsv() {
    const header = [
      "timestamp",
      "sensorId",
      "rawDistanceCm",
      "filteredDistanceCm",
      "echoTimeMicroseconds",
      "vehicleSpeedKmph",
      "alertState",
      "buzzerMode",
      "recommendation",
      "ttcSec"
    ];
    const rows = this.entries.map((entry) =>
      header.map((key) => JSON.stringify(entry[key] ?? "")).join(",")
    );
    return [header.join(","), ...rows].join("\n");
  }
}

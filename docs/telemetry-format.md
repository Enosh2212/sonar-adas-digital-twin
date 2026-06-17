# Telemetry Format

Each simulation frame produces a telemetry packet.

| Field | Meaning |
|---|---|
| `timestamp` | ISO timestamp for the reading |
| `sensorId` | Virtual sensor identifier |
| `rawDistanceCm` | Noisy raw sensor reading |
| `filteredDistanceCm` | ECU-filtered distance |
| `echoTimeMicroseconds` | Simulated echo return time |
| `vehicleSpeedKmph` | Vehicle speed input |
| `alertState` | Safe / Caution / Danger / Critical |
| `buzzerMode` | Off / Slow / Fast / Continuous |
| `recommendation` | Driver-facing action |
| `ttcSec` | Estimated time to collision |

The dashboard can export telemetry as CSV for analysis.

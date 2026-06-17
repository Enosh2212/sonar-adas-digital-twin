# Sonar ADAS Digital Twin

A software-only automotive sensing prototype that simulates ultrasonic obstacle detection, echo-time distance measurement, ECU-style filtering, driver alert logic, audible buzzer behavior, and live telemetry visualization.

> This project is a digital twin / simulation prototype. It does not require physical Arduino, ESP32, or HC-SR04 hardware in the current version. The goal is to model how a sensor-backed ADAS obstacle alert pipeline would behave before moving to hardware.

## Features

- Virtual ultrasonic sensor model with 40 kHz sonar pulse concept
- Echo-time calculation using speed-of-sound based distance logic
- Sensor noise and quantized raw readings
- ECU-style median filtering over recent readings
- Safety states: Safe, Caution, Danger, Critical
- Time-to-collision approximation from distance and vehicle speed
- Driver cluster visualization with warning states and recommendations
- Web Audio API buzzer patterns: slow beep, fast beep, continuous alert
- Live telemetry table and CSV export
- Virtual circuit/data-flow: Sensor → Echo Model → Noise Layer → ECU Filter → Alert Logic → Cluster/Buzzer

## Tech Stack

- JavaScript ES Modules
- HTML5 Canvas
- Web Audio API
- Vite
- CSS responsive dashboard UI

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite, usually:

```text
http://localhost:5173
```

## Project Structure

```text
src/
  core/
    vehicleModel.js
    obstacleModel.js
    ultrasonicSensor.js
    sensorNoise.js
    ecuProcessor.js
    alertDecisionEngine.js
    buzzerController.js
    telemetryBus.js
  simulation/
    simulationLoop.js
    scenarioManager.js
    sampleScenarios.js
  dashboard/
    renderVehicleScene.js
    renderCircuitFlow.js
    renderDriverCluster.js
    renderTelemetry.js
    renderBeepWave.js
  audio/
    beepEngine.js
```

## Detection Logic

| Zone | Distance | Buzzer | Driver Recommendation |
|---|---:|---|---|
| Safe | > 150 cm | Off | Maintain speed |
| Caution | 80–150 cm | Slow beep | Reduce speed |
| Danger | 40–80 cm | Fast beep | Brake now |
| Critical | < 40 cm | Continuous | Emergency brake |

## Telemetry Packet

Example telemetry emitted by the simulation loop:

```json
{
  "sensorId": "front_center",
  "rawDistanceCm": 86.4,
  "filteredDistanceCm": 82.9,
  "echoTimeMicroseconds": 4830.9,
  "vehicleSpeedKmph": 38,
  "alertState": "DANGER",
  "buzzerMode": "FAST_BEEP",
  "recommendation": "BRAKE NOW",
  "ttcSec": 0.79
}
```

## Resume Line

**Sonar ADAS Digital Twin - Obstacle Detection & Driver Assistance Prototype | JavaScript, HTML5 Canvas, Web Audio API, Sensor Simulation**

- Built a software-based Sonar ADAS digital twin that simulates ultrasonic echo-time distance measurement, sensor noise, ECU-style filtering, threshold-based alert logic, cockpit warning states, audible buzzer patterns, live telemetry, and CSV log export.

## Limitations

- No physical vehicle integration.
- No physical Arduino/ESP32/HC-SR04 hardware is connected in this version.
- The sensor behavior is modeled in software for educational and portfolio demonstration purposes.
- This project is not a real automotive safety system and must not be used for actual driving decisions.

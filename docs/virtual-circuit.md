# Virtual Circuit

This software version represents the hardware path as virtual modules.

| Hardware Concept | Software Module |
|---|---|
| HC-SR04 ultrasonic sensor | `ultrasonicSensor.js` |
| Environmental noise | `sensorNoise.js` |
| Microcontroller/ECU | `ecuProcessor.js` |
| Threshold decision logic | `alertDecisionEngine.js` |
| Buzzer hardware | `buzzerController.js` + `beepEngine.js` |
| Serial telemetry | `telemetryBus.js` |
| Driver instrument cluster | `renderDriverCluster.js` |

## Future Hardware Port

A hardware-backed version could replace the virtual sensor module with serial data from an Arduino/ESP32 while keeping the same dashboard and alert logic.

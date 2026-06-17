# Architecture

The project models a hardware-style ADAS sonar pipeline as a software digital twin.

```text
Virtual Vehicle Environment
        ↓
Obstacle Distance Model
        ↓
Virtual Ultrasonic Sensor
        ↓
Echo-Time Measurement
        ↓
Sensor Noise Model
        ↓
ECU Median Filter
        ↓
Alert Decision Engine
        ↓
Driver Cluster + Buzzer + Telemetry Log
```

## Why Digital Twin?

The project avoids fake hardware claims. Instead of pretending that a real Arduino circuit is connected, it models the behavior of ultrasonic sensing and driver alert logic through software modules. This keeps the project honest while still demonstrating embedded-system thinking.

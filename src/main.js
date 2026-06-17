import "./styles.css";
import { VehicleModel } from "./core/vehicleModel.js";
import { ObstacleModel } from "./core/obstacleModel.js";
import { UltrasonicSensor } from "./core/ultrasonicSensor.js";
import { ECUProcessor } from "./core/ecuProcessor.js";
import { BuzzerController } from "./core/buzzerController.js";
import { TelemetryBus } from "./core/telemetryBus.js";
import { ScenarioManager } from "./simulation/scenarioManager.js";
import { SimulationLoop } from "./simulation/simulationLoop.js";
import { renderVehicleScene } from "./dashboard/renderVehicleScene.js";
import { renderCircuitFlow } from "./dashboard/renderCircuitFlow.js";
import { renderDriverCluster } from "./dashboard/renderDriverCluster.js";
import { renderTelemetry } from "./dashboard/renderTelemetry.js";
import { renderBeepWave } from "./dashboard/renderBeepWave.js";
import { BeepEngine } from "./audio/beepEngine.js";

const elements = {
  sceneCanvas: document.querySelector("#sceneCanvas"),
  beepCanvas: document.querySelector("#beepCanvas"),
  workflow: document.querySelector("#workflow"),
  distanceInput: document.querySelector("#distanceInput"),
  speedInput: document.querySelector("#speedInput"),
  noiseInput: document.querySelector("#noiseInput"),
  rangeInput: document.querySelector("#rangeInput"),
  distanceValue: document.querySelector("#distanceValue"),
  speedValue: document.querySelector("#speedValue"),
  noiseValue: document.querySelector("#noiseValue"),
  rangeValue: document.querySelector("#rangeValue"),
  pauseButton: document.querySelector("#pauseButton"),
  resetButton: document.querySelector("#resetButton"),
  beepButton: document.querySelector("#beepButton"),
  exportButton: document.querySelector("#exportButton")
};

const vehicle = new VehicleModel({ speedKmph: Number(elements.speedInput.value) });
const obstacle = new ObstacleModel({ distanceCm: Number(elements.distanceInput.value) });
const sensor = new UltrasonicSensor({ maxRangeCm: Number(elements.rangeInput.value) });
const ecu = new ECUProcessor({ windowSize: 7 });
const buzzer = new BuzzerController();
const telemetry = new TelemetryBus({ maxEntries: 100 });
const scenario = new ScenarioManager({
  vehicle,
  obstacle,
  sensor,
  noiseLevelCm: Number(elements.noiseInput.value)
});
const loop = new SimulationLoop({ vehicle, obstacle, sensor, ecu, buzzer, telemetry, scenario });
const beepEngine = new BeepEngine();

let paused = false;

function syncControlsFromModels() {
  elements.distanceInput.value = Math.round(obstacle.distanceCm);
  elements.speedInput.value = Math.round(vehicle.speedKmph);
  elements.noiseInput.value = Math.round(scenario.noiseLevelCm);
  elements.rangeInput.value = Math.round(sensor.maxRangeCm);

  elements.distanceValue.textContent = `${Math.round(obstacle.distanceCm)} cm`;
  elements.speedValue.textContent = `${Math.round(vehicle.speedKmph)} km/h`;
  elements.noiseValue.textContent = `±${Math.round(scenario.noiseLevelCm)} cm`;
  elements.rangeValue.textContent = `${Math.round(sensor.maxRangeCm)} cm`;
}

function bindControls() {
  elements.distanceInput.addEventListener("input", (event) => {
    scenario.autoApproach = false;
    obstacle.setDistance(event.target.value);
    syncControlsFromModels();
  });

  elements.speedInput.addEventListener("input", (event) => {
    vehicle.setSpeed(event.target.value);
    syncControlsFromModels();
  });

  elements.noiseInput.addEventListener("input", (event) => {
    scenario.setNoise(event.target.value);
    syncControlsFromModels();
  });

  elements.rangeInput.addEventListener("input", (event) => {
    sensor.setRange(event.target.value);
    syncControlsFromModels();
  });

  elements.pauseButton.addEventListener("click", () => {
    paused = !paused;
    scenario.setPaused(paused);
    elements.pauseButton.textContent = paused ? "Resume" : "Pause";
  });

  elements.resetButton.addEventListener("click", () => {
    scenario.reset();
    scenario.autoApproach = true;
    ecu.reset();
    syncControlsFromModels();
  });

  elements.beepButton.addEventListener("click", async () => {
    if (!beepEngine.enabled) {
      await beepEngine.enable();
      elements.beepButton.textContent = "Disable Beep";
    } else {
      beepEngine.disable();
      elements.beepButton.textContent = "Enable Beep";
    }
  });

  elements.exportButton.addEventListener("click", () => {
    const blob = new Blob([telemetry.toCsv()], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "sonar-adas-telemetry.csv";
    link.click();
    URL.revokeObjectURL(url);
  });
}

function render() {
  const { packet } = loop.tick();
  syncControlsFromModels();

  renderVehicleScene(elements.sceneCanvas, packet, {
    obstacleDistanceCm: obstacle.distanceCm,
    sensorRangeCm: sensor.maxRangeCm
  });
  renderCircuitFlow(elements.workflow, packet);
  renderDriverCluster(packet);
  renderTelemetry(packet, telemetry.latest(12));
  renderBeepWave(elements.beepCanvas, packet);

  if (packet) beepEngine.update(packet.buzzerMode);
  requestAnimationFrame(render);
}

bindControls();
syncControlsFromModels();
renderCircuitFlow(elements.workflow, null);
requestAnimationFrame(render);

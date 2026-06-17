export function renderVehicleScene(canvas, packet, controls) {
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  const time = performance.now() / 1000;
  const state = packet?.alertState || "SAFE";
  const distance = packet?.filteredDistanceCm ?? controls.obstacleDistanceCm;
  const maxRange = packet?.sensorRangeCm ?? controls.sensorRangeCm;

  ctx.clearRect(0, 0, w, h);
  drawBackground(ctx, w, h);
  drawRoad(ctx, w, h, time);

  const car = { x: 92, y: 208, width: 420, height: 148 };
  const sensor = { x: car.x + car.width - 18, y: car.y + 78 };
  const obstacleX = map(distance, 25, maxRange, sensor.x + 50, w - 132);
  const obstacle = { x: Math.min(w - 138, obstacleX), y: car.y + 52, width: 82, height: 100 };

  drawCar(ctx, car, state);
  drawSensorWaves(ctx, sensor, obstacle, state, time);
  drawObstacle(ctx, obstacle, state);
  drawMeasurement(ctx, sensor, obstacle, distance, state);
  drawPulseTrace(ctx, 62, 440, w - 124, 74, packet, time);
}

function drawBackground(ctx, w, h) {
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, "#0b1526");
  grad.addColorStop(0.55, "#06101d");
  grad.addColorStop(1, "#040813");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "rgba(84, 170, 255, 0.08)";
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 42) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x - 110, h);
    ctx.stroke();
  }
}

function drawRoad(ctx, w, h, time) {
  const roadY = 356;
  const roadGrad = ctx.createLinearGradient(0, roadY, 0, h);
  roadGrad.addColorStop(0, "rgba(148,163,184,0.07)");
  roadGrad.addColorStop(1, "rgba(15,23,42,0.82)");
  ctx.fillStyle = roadGrad;
  ctx.fillRect(0, roadY, w, h - roadY);

  ctx.strokeStyle = "rgba(203,213,225,0.24)";
  ctx.lineWidth = 3;
  ctx.setLineDash([44, 42]);
  ctx.lineDashOffset = -time * 40;
  ctx.beginPath();
  ctx.moveTo(30, roadY + 56);
  ctx.lineTo(w - 30, roadY + 56);
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawCar(ctx, car, state) {
  const { x, y, width, height } = car;
  const danger = state === "DANGER" || state === "CRITICAL";
  ctx.save();

  // body shadow
  ctx.fillStyle = "rgba(0,0,0,0.42)";
  roundedRect(ctx, x + 10, y + height - 18, width - 20, 38, 30);
  ctx.fill();

  // body
  const bodyGrad = ctx.createLinearGradient(x, y, x + width, y + height);
  bodyGrad.addColorStop(0, "#141c2c");
  bodyGrad.addColorStop(0.45, "#253044");
  bodyGrad.addColorStop(1, "#111827");
  ctx.fillStyle = bodyGrad;
  roundedRect(ctx, x + 12, y + 54, width - 24, 82, 30);
  ctx.fill();

  // roof
  ctx.beginPath();
  ctx.moveTo(x + 92, y + 58);
  ctx.bezierCurveTo(x + 140, y + 2, x + 284, y + 4, x + 338, y + 62);
  ctx.lineTo(x + 92, y + 62);
  ctx.closePath();
  ctx.fillStyle = "#1d293c";
  ctx.fill();
  ctx.strokeStyle = "rgba(148,163,184,0.32)";
  ctx.stroke();

  // windows
  ctx.fillStyle = "rgba(70, 121, 176, 0.23)";
  roundedRect(ctx, x + 118, y + 30, 80, 35, 8); ctx.fill();
  roundedRect(ctx, x + 208, y + 26, 90, 39, 8); ctx.fill();

  // wheels
  drawWheel(ctx, x + 112, y + 136);
  drawWheel(ctx, x + 314, y + 136);

  // front sensors and headlight
  ctx.fillStyle = danger ? "#ff5555" : "#55a8ff";
  ctx.shadowColor = danger ? "rgba(255,85,85,0.85)" : "rgba(85,168,255,0.85)";
  ctx.shadowBlur = 18;
  ctx.fillRect(x + width - 24, y + 82, 18, 8);
  ctx.beginPath(); ctx.arc(x + width - 16, y + 76, 4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + width - 16, y + 94, 4, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  drawLabel(ctx, x + 150, y - 2, "EGO VEHICLE", "#55a8ff");
  drawLabel(ctx, x + width - 10, y + 156, "FRONT BUMPER ULTRASONIC SENSOR", danger ? "#ff5555" : "#55a8ff", "right");
}

function drawWheel(ctx, cx, cy) {
  ctx.fillStyle = "#030712"; ctx.beginPath(); ctx.arc(cx, cy, 31, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "rgba(203,213,225,0.32)"; ctx.lineWidth = 5; ctx.stroke();
  ctx.strokeStyle = "rgba(85,168,255,0.30)"; ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI * 2 * i) / 8;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * 22, cy + Math.sin(a) * 22); ctx.stroke();
  }
}

function drawSensorWaves(ctx, sensor, obstacle, state, time) {
  const danger = state === "DANGER" || state === "CRITICAL";
  const color = danger ? "255,85,85" : state === "CAUTION" ? "255,209,92" : "85,168,255";
  ctx.save();
  ctx.lineWidth = 3;
  for (let i = 0; i < 8; i++) {
    const pulse = ((time * 2.4 + i * 0.18) % 1);
    const x = sensor.x + 28 + pulse * Math.max(60, obstacle.x - sensor.x - 10);
    const radius = 18 + i * 9;
    ctx.strokeStyle = `rgba(${color}, ${0.52 - pulse * 0.42})`;
    ctx.beginPath();
    ctx.arc(x, sensor.y, radius, -0.78, 0.78);
    ctx.stroke();
  }
  ctx.setLineDash([12, 13]);
  ctx.strokeStyle = "rgba(226,232,240,0.34)";
  ctx.beginPath(); ctx.moveTo(sensor.x, sensor.y); ctx.lineTo(obstacle.x, sensor.y); ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}

function drawObstacle(ctx, obstacle, state) {
  const { x, y, width, height } = obstacle;
  const danger = state === "DANGER" || state === "CRITICAL";
  ctx.save();
  const grad = ctx.createLinearGradient(x, y, x + width, y + height);
  grad.addColorStop(0, danger ? "#6b2a32" : "#3c4758");
  grad.addColorStop(1, "#1b2230");
  ctx.fillStyle = grad;
  roundedRect(ctx, x, y, width, height, 10);
  ctx.fill();
  ctx.strokeStyle = danger ? "rgba(255,85,85,0.72)" : "rgba(148,163,184,0.32)";
  ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.08)";
  ctx.fillRect(x + 8, y + 12, width - 16, 12);
  ctx.fillRect(x + 8, y + 36, width - 16, 12);
  ctx.restore();
  drawLabel(ctx, x + width / 2, y - 34, "DETECTED OBSTACLE", danger ? "#ff5555" : "#ffd15c");
}

function drawMeasurement(ctx, sensor, obstacle, distance, state) {
  const danger = state === "DANGER" || state === "CRITICAL";
  ctx.strokeStyle = danger ? "rgba(255,85,85,0.86)" : "rgba(119,221,156,0.82)";
  ctx.lineWidth = 2;
  const y = sensor.y + 112;
  ctx.beginPath(); ctx.moveTo(sensor.x, y); ctx.lineTo(obstacle.x, y); ctx.stroke();
  ctx.fillStyle = danger ? "#ff7777" : "#77dd9c";
  ctx.font = "800 18px Inter, system-ui";
  ctx.textAlign = "center";
  ctx.fillText(`${Math.round(distance)} cm`, (sensor.x + obstacle.x) / 2, y - 10);
}

function drawPulseTrace(ctx, x, y, width, height, packet, time) {
  ctx.save();
  roundedRect(ctx, x, y, width, height, 16);
  ctx.fillStyle = "rgba(3,7,18,0.48)"; ctx.fill();
  ctx.strokeStyle = "rgba(85,168,255,0.20)"; ctx.stroke();
  ctx.fillStyle = "#8cc5ff"; ctx.font = "800 13px Inter, system-ui"; ctx.fillText("SONAR PULSE 40 kHz", x + 18, y + 26);
  ctx.fillStyle = "#a7b2c6"; ctx.font = "700 12px Inter, system-ui";
  ctx.fillText(`Echo time: ${packet?.echoTimeMicroseconds ?? "--"} μs`, x + width - 220, y + 26);
  ctx.strokeStyle = "rgba(85,168,255,0.9)"; ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < width - 220; i++) {
    const px = x + 160 + i;
    const amp = i < 60 ? squareWave(i) * 18 : Math.sin(i * 0.22 + time * 9) * Math.exp(-(i - 60) / 150) * 16;
    const py = y + height / 2 + amp;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.restore();
}

function squareWave(i) { return Math.floor(i / 8) % 2 === 0 ? -1 : 1; }
function map(value, inMin, inMax, outMin, outMax) { return outMin + ((value - inMin) / (inMax - inMin)) * (outMax - outMin); }
function roundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}
function drawLabel(ctx, x, y, text, color, align = "center") {
  ctx.save();
  ctx.font = "850 12px Inter, system-ui";
  ctx.textAlign = align;
  const metrics = ctx.measureText(text);
  const pad = 10;
  const bx = align === "right" ? x - metrics.width - pad * 2 : x - metrics.width / 2 - pad;
  roundedRect(ctx, bx, y, metrics.width + pad * 2, 27, 7);
  ctx.fillStyle = "rgba(3,7,18,0.70)"; ctx.fill();
  ctx.strokeStyle = color; ctx.stroke();
  ctx.fillStyle = color; ctx.fillText(text, align === "right" ? x - pad : x, y + 18);
  ctx.restore();
}

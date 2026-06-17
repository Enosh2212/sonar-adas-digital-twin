export function renderBeepWave(canvas, packet) {
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  const mode = packet?.buzzerMode || "OFF";
  const time = performance.now() / 1000;
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = mode === "OFF" ? "rgba(148,163,184,0.32)" : "rgba(255,85,85,0.92)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let x = 0; x < w; x++) {
    let amp = 0;
    if (mode !== "OFF") {
      const envelope = mode === "CONTINUOUS" ? 1 : Math.sin((x / w) * Math.PI * 8 + time * 10) > 0 ? 1 : 0.18;
      amp = Math.sin(x * 0.12 + time * 22) * 22 * envelope;
    }
    const y = h / 2 + amp;
    if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
}

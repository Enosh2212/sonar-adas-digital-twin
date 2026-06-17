const nodes = [
  { icon: "📡", title: "Ultrasonic Sensor", text: "Virtual 40 kHz pulse and echo-time capture" },
  { icon: "〰️", title: "Echo Model", text: "Distance converted to round-trip pulse duration" },
  { icon: "🎚️", title: "Noise Layer", text: "Sensor jitter and quantized raw readings" },
  { icon: "🧠", title: "ECU Filter", text: "Median filter stabilizes last readings" },
  { icon: "⚠️", title: "Alert Logic", text: "Threshold + TTC based decision state" },
  { icon: "🔊", title: "Cluster/Buzzer", text: "Driver warning, beep pattern, telemetry log" }
];

export function renderCircuitFlow(container, packet) {
  const severity = packet?.alertSeverity ?? 1;
  container.innerHTML = nodes
    .map((node, index) => {
      const active = index <= Math.min(5, severity + 1);
      const warning = severity >= 3 && index >= 4;
      return `
        <article class="flow-node ${active ? "active" : ""} ${warning ? "warning" : ""}">
          <span class="flow-icon">${node.icon}</span>
          <strong>${node.title}</strong>
          <span>${node.text}</span>
        </article>
      `;
    })
    .join("");
}

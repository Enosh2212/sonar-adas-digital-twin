export function renderTelemetry(packet, entries) {
  if (!packet) return;

  setText("#rawMetric", `${packet.rawDistanceCm} cm`);
  setText("#filteredMetric", `${packet.filteredDistanceCm} cm`);
  setText("#echoMetric", `${packet.echoTimeMicroseconds} μs`);
  setText("#ttcMetric", packet.ttcSec === "∞" ? "∞" : `${packet.ttcSec} s`);
  setText("#buzzerMetric", packet.buzzerPattern.label);
  setText("#recommendMetric", packet.recommendation);

  setText("#stateLabel", packet.alertState);
  setText("#stateDescription", packet.description);

  const safetyCard = document.querySelector("#safetyCard");
  safetyCard.classList.remove("safe", "caution", "danger", "critical");
  safetyCard.classList.add(packet.alertState.toLowerCase());

  const body = document.querySelector("#readingsBody");
  body.innerHTML = entries.slice(0, 12).map((entry) => {
    const className = `state-${entry.alertState.toLowerCase()}`;
    const ttc = entry.ttcSec === "∞" ? "∞" : `${entry.ttcSec}s`;
    return `
      <tr>
        <td>${new Date(entry.timestamp).toLocaleTimeString()}</td>
        <td>${entry.rawDistanceCm} cm</td>
        <td>${entry.filteredDistanceCm} cm</td>
        <td>${entry.echoTimeMicroseconds} μs</td>
        <td class="${className}">${entry.alertState}</td>
        <td>${ttc}</td>
      </tr>
    `;
  }).join("");
}

function setText(selector, value) {
  const el = document.querySelector(selector);
  if (el) el.textContent = value;
}

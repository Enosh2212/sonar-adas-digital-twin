export function renderDriverCluster(packet) {
  if (!packet) return;

  const state = document.querySelector("#clusterState");
  const distance = document.querySelector("#clusterDistance");
  const recommendation = document.querySelector("#clusterRecommendation");
  const buzzer = document.querySelector("#buzzerStatus");
  const ring = document.querySelector(".cluster-ring");

  state.textContent = packet.alertState;
  distance.textContent = `${Math.round(packet.filteredDistanceCm)} cm`;
  recommendation.textContent = packet.recommendation;
  buzzer.textContent = packet.buzzerPattern.label;
  ring.classList.toggle("alert", packet.alertSeverity >= 3);
}

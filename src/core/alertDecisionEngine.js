export function calculateTtc(distanceCm, speedKmph) {
  const speedMs = speedKmph / 3.6;
  if (speedMs <= 0.1) return Infinity;
  return (distanceCm / 100) / speedMs;
}

export function getAlertDecision(distanceCm, speedKmph) {
  const ttcSec = calculateTtc(distanceCm, speedKmph);

  if (distanceCm < 40) {
    return {
      state: "CRITICAL",
      severity: 4,
      buzzerMode: "CONTINUOUS",
      recommendation: "EMERGENCY BRAKE",
      description: "Obstacle is inside the critical collision zone.",
      ttcSec
    };
  }

  if (distanceCm < 80) {
    return {
      state: "DANGER",
      severity: 3,
      buzzerMode: "FAST_BEEP",
      recommendation: "BRAKE NOW",
      description: "Obstacle is within the danger range.",
      ttcSec
    };
  }

  if (distanceCm < 150) {
    return {
      state: "CAUTION",
      severity: 2,
      buzzerMode: "SLOW_BEEP",
      recommendation: "REDUCE SPEED",
      description: "Obstacle is approaching the warning range.",
      ttcSec
    };
  }

  return {
    state: "SAFE",
    severity: 1,
    buzzerMode: "OFF",
    recommendation: "MAINTAIN SPEED",
    description: "Obstacle is outside the warning zone.",
    ttcSec
  };
}

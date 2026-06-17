export function applySensorNoise(distanceCm, noiseLevelCm) {
  const jitter = (Math.random() * 2 - 1) * Number(noiseLevelCm);
  const quantization = Math.round((distanceCm + jitter) * 10) / 10;
  return Math.max(0, quantization);
}

export function generateBurstReadings(baseDistanceCm, noiseLevelCm, samples = 5) {
  return Array.from({ length: samples }, () => applySensorNoise(baseDistanceCm, noiseLevelCm));
}

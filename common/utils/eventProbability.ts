export function calculateEventProbability(
  baseProbability: number,
  day: number,
  crewCount: number,
  resources: { water: number; oxygen: number; food: number; energy: number }
): number {
  // Base probability
  let probability = baseProbability;
  
  // Adjust based on day (higher chance as mission progresses)
  if (day > 10) {
    probability *= 1.2;
  }
  if (day > 20) {
    probability *= 1.5;
  }
  
  // Adjust based on crew count (more crew = more events)
  probability *= (crewCount / 3);
  
  // Adjust based on resource levels (low resources = more crises)
  const resourceStress = (
    (1 - resources.water / 300) +
    (1 - resources.oxygen / 90) +
    (1 - resources.food / 90) +
    (1 - Math.min(1, resources.energy / 180))
  ) / 4;
  
  if (resourceStress > 0.5) {
    probability *= 1.3;
  }
  
  return Math.min(1.0, probability);
}

export function getRandomEvent(events: Array<{ id: string; probability: number }>): string | null {
  const totalProbability = events.reduce((sum, event) => sum + event.probability, 0);
  
  if (totalProbability === 0) return null;
  
  const random = Math.random() * totalProbability;
  let cumulative = 0;
  
  for (const event of events) {
    cumulative += event.probability;
    if (random <= cumulative) {
      return event.id;
    }
  }
  
  return null;
}
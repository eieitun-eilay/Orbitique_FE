export function calculateDaysRemaining(currentDay: number, totalDays: number = 30): number {
  return Math.max(0, totalDays - currentDay);
}

export function getMissionProgress(currentDay: number, totalDays: number = 30): number {
  return Math.min(100, Math.round((currentDay / totalDays) * 100));
}

export function isMissionComplete(currentDay: number, totalDays: number = 30): boolean {
  return currentDay >= totalDays;
}

export function isMissionFailed(resources: { water: number; oxygen: number; food: number }): boolean {
  return resources.water <= 0 || resources.oxygen <= 0 || resources.food <= 0;
}

export function getDayPhase(day: number): 'day' | 'night' {
  // Simple simulation: day phase alternates every 15 days
  return day % 30 < 15 ? 'day' : 'night';
}
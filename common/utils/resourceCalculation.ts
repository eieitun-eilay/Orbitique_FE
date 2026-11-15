import { INITIAL_RESOURCES } from '@/common/constants/resources';

export function calculateDailyConsumption(
  crewCount: number,
  baseConsumption: typeof INITIAL_RESOURCES = INITIAL_RESOURCES
): {
  water: number;
  oxygen: number;
  food: number;
} {
  const multiplier = crewCount / 3;
  
  return {
    water: Math.round(baseConsumption.water.consumption * multiplier),
    oxygen: Math.round(baseConsumption.oxygen.consumption * multiplier),
    food: Math.round(baseConsumption.food.consumption * multiplier * 10) / 10
  };
}

export function calculateResourceChange(
  resources: Record<string, number>,
  consumption: { water: number; oxygen: number; food: number },
  energyProduction: number = 7
): Record<string, number> {
  return {
    ...resources,
    water: Math.max(0, resources.water - consumption.water),
    oxygen: Math.max(0, resources.oxygen - consumption.oxygen),
    food: Math.max(0, resources.food - consumption.food),
    energy: resources.energy + energyProduction
  };
}
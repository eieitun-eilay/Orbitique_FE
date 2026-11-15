import { BUILDING_COSTS } from '@/common/constants/buildings';

export function calculateBuildingCost(
  buildingType: keyof typeof BUILDING_COSTS,
  quantity: number = 1
): number {
  return (BUILDING_COSTS[buildingType] || 0) * quantity;
}

export function getBuildingCost(buildingType: keyof typeof BUILDING_COSTS): number {
  return BUILDING_COSTS[buildingType] || 0;
}

export function canAffordBuilding(
  buildingType: keyof typeof BUILDING_COSTS,
  credits: number,
  quantity: number = 1
): boolean {
  return credits >= calculateBuildingCost(buildingType, quantity);
}

export function getAffordabilityStatus(
  buildingType: keyof typeof BUILDING_COSTS,
  credits: number,
  quantity: number = 1
): 'affordable' | 'insufficient' | 'unknown' {
  if (credits < 0) return 'unknown';
  
  const cost = calculateBuildingCost(buildingType, quantity);
  return credits >= cost ? 'affordable' : 'insufficient';
}
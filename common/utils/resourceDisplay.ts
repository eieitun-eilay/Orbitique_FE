import { INITIAL_RESOURCES } from '@/common/constants/resources';

export function formatResourceDisplay(
  value: number,
  resourceType: keyof typeof INITIAL_RESOURCES,
  unit?: string
): string {
  const resource = INITIAL_RESOURCES[resourceType];
  const displayUnit = unit || resource.unit;
  
  if (value >= 1000) {
    return `${Math.round(value / 100) / 10} ${displayUnit}`;
  }
  
  return `${Math.round(value)} ${displayUnit}`;
}

export function getResourceColor(resourceType: string): string {
  switch (resourceType) {
    case 'water':
      return 'text-blue-400';
    case 'oxygen':
      return 'text-green-400';
    case 'food':
      return 'text-yellow-400';
    case 'energy':
      return 'text-purple-400';
    default:
      return 'text-gray-400';
  }
}

export function getConsumptionText(consumption: number): string {
  const sign = consumption >= 0 ? '+' : '';
  return `${sign}${consumption}`;
}
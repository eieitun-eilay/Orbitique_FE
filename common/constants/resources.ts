export const RESOURCE_TYPES = {
  WATER: 'water',
  OXYGEN: 'oxygen',
  FOOD: 'food',
  ENERGY: 'energy'
} as const;

export type ResourceType = typeof RESOURCE_TYPES[keyof typeof RESOURCE_TYPES];

export const INITIAL_RESOURCES = {
  [RESOURCE_TYPES.WATER]: { value: 300, unit: 'L', consumption: -7 },
  [RESOURCE_TYPES.OXYGEN]: { value: 90, unit: 'kg', consumption: -2 },
  [RESOURCE_TYPES.FOOD]: { value: 90, unit: 'kg', consumption: -2.5 },
  [RESOURCE_TYPES.ENERGY]: { value: 180, unit: 'kWh', consumption: +7 }
} as const;

export const BUILDING_CATEGORIES = {
  ENERGY: 'energy',
  LIFE_SUPPORT: 'life-support',
  RESOURCE: 'resource',
  HABITATION: 'habitation'
} as const;

export type BuildingCategory = typeof BUILDING_CATEGORIES[keyof typeof BUILDING_CATEGORIES];
export const CROP_TYPES = {
  LETTUCE: {
    name: 'Lettuce',
    growingTime: 2,
    plantingWater: 10,
    plantingEnergy: 5,
    harvestFood: 30,
    harvestScore: 20,
  },
  POTATO: {
    name: 'Potato',
    growingTime: 3,
    plantingWater: 15,
    plantingEnergy: 8,
    harvestFood: 45,
    harvestScore: 30,
  },
} as const;

export type CropType = keyof typeof CROP_TYPES;
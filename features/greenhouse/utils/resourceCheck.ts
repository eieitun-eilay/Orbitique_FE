import { CROP_TYPES } from './constants';

interface ResourceCheckParams {
  water: number;
  energy: number;
  crop: 'lettuce' | 'potato';
}

export function canPlantCrop({ water, energy, crop }: ResourceCheckParams): boolean {
  const cropDetails = crop === 'lettuce' ? CROP_TYPES.LETTUCE : CROP_TYPES.POTATO;
  return water >= cropDetails.plantingWater && energy >= cropDetails.plantingEnergy;
}

export function getInsufficientResources({ water, energy, crop }: ResourceCheckParams): string[] {
  const cropDetails = crop === 'lettuce' ? CROP_TYPES.LETTUCE : CROP_TYPES.POTATO;
  const insufficient: string[] = [];
  
  if (water < cropDetails.plantingWater) {
    insufficient.push(`Water (${water}/${cropDetails.plantingWater} L)`);
  }
  
  if (energy < cropDetails.plantingEnergy) {
    insufficient.push(`Energy (${energy}/${cropDetails.plantingEnergy} kWh)`);
  }
  
  return insufficient;
}
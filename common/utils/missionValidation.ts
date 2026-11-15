import { DEFAULT_MISSION_CONFIG } from '@/common/constants/mission';

export function validateMissionConfig(config: any): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  if (!config || typeof config !== 'object') {
    errors.push('Configuration must be an object');
    return { isValid: false, errors };
  }
  
  // Validate crew count
  if (config.crew == null || config.crew < 1 || config.crew > 6 || !Number.isInteger(config.crew)) {
    errors.push('Crew count must be an integer between 1 and 6');
  }
  
  // Validate duration
  const validDurations = ['15', '30', '45'];
  if (!validDurations.includes(config.duration)) {
    errors.push('Duration must be one of: 15, 30, or 45 days');
  }
  
  // Validate resources
  if (config.resources) {
    const requiredResources = ['water', 'oxygen', 'food', 'energy', 'credits'];
    for (const resource of requiredResources) {
      if (config.resources[resource] == null || config.resources[resource] < 0) {
        errors.push(`Resource ${resource} must be a non-negative number`);
      }
    }
  }
  
  return { isValid: errors.length === 0, errors };
}

export function getMissionSummary(config: any): string {
  return `${config.crew} crew members, ${config.duration} days, ${config.difficulty} difficulty`;
}
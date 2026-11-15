export const FEATURE_FLAGS = {
  ENABLE_BUILDING_CATALOG: true,
  ENABLE_EVENT_SYSTEM: true,
  ENABLE_DAILY_REPORTS: true,
  ENABLE_RESOURCE_MANAGEMENT: true,
  ENABLE_MISSION_BRIEFING: true,
  ENABLE_CUSTOM_MISSIONS: true,
  ENABLE_GUIDED_MISSIONS: true,
  ENABLE_THEME_SWITCHING: false,
  ENABLE_I18N: false,
  ENABLE_ANALYTICS: false
} as const;

export type FeatureFlag = keyof typeof FEATURE_FLAGS;

export function isFeatureEnabled(flag: FeatureFlag): boolean {
  return FEATURE_FLAGS[flag];
}

export function getEnabledFeatures(): FeatureFlag[] {
  return Object.keys(FEATURE_FLAGS).filter(
    (flag): flag is FeatureFlag => FEATURE_FLAGS[flag as FeatureFlag]
  ) as FeatureFlag[];
}

export function setFeatureFlag(flag: FeatureFlag, enabled: boolean): void {
  // In a real app, this would update the feature flags
  console.log(`Feature flag ${flag} set to ${enabled}`);
}
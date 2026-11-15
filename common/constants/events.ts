export const EVENT_TYPES = {
  SOLAR_FLARE: 'solar-flare',
  METEOR_SHOWER: 'meteor-shower',
  LUNAR_QUAKE: 'lunar-quake',
  EQUIPMENT_FAILURE: 'equipment-failure',
  RESOURCE_DISCOVERY: 'resource-discovery'
} as const;

export type EventType = typeof EVENT_TYPES[keyof typeof EVENT_TYPES];

export const EVENT_IMPACTS = {
  POSITIVE: 'positive',
  NEGATIVE: 'negative',
  NEUTRAL: 'neutral'
} as const;

export type EventImpact = typeof EVENT_IMPACTS[keyof typeof EVENT_IMPACTS];
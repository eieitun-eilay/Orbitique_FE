export const MISSION_MODES = {
  GUIDED: 'guided',
  CUSTOM: 'custom'
} as const;

export type MissionMode = typeof MISSION_MODES[keyof typeof MISSION_MODES];

export const DIFFICULTY_LEVELS = {
  EASY: 'easy',
  NORMAL: 'normal',
  HARD: 'hard'
} as const;

export type DifficultyLevel = typeof DIFFICULTY_LEVELS[keyof typeof DIFFICULTY_LEVELS];

export const MISSION_DURATIONS = {
  '15': 15,
  '30': 30,
  '45': 45
} as const;

export type MissionDuration = keyof typeof MISSION_DURATIONS;

export const DEFAULT_MISSION_CONFIG = {
  mode: MISSION_MODES.GUIDED,
  crew: 3,
  difficulty: DIFFICULTY_LEVELS.NORMAL,
  duration: '30' as MissionDuration,
  resources: {
    water: 300,
    oxygen: 90,
    food: 90,
    energy: 180,
    credits: 100
  }
};
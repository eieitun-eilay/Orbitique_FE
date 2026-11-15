import { z } from 'zod';

// Mission management
export const MissionCreateSchema = z.object({
  name: z.string().min(3),
  game_mode: z.string().default('training'),
  total_days: z.number().int().default(30),
  crew_count: z.number().int().default(3),
  starting_resources: z.record(z.string(), z.number()).optional(),
});

export const MissionDetailResponseSchema = z.object({
  id: z.string(),
  name: z.string(),
  game_mode: z.string(),
  total_days: z.number().int(),
  current_day: z.number().int(),
  crew_count: z.number().int(),
  resources: z.record(z.string(), z.number()),
  buildings: z.array(z.object({
    id: z.string(),
    type: z.string(),
    level: z.number().int(),
    status: z.string(),
    production: z.record(z.string(), z.number()).optional(),
    cost: z.record(z.string(), z.number()).optional(),
  })),
  logs: z.array(z.object({
    day: z.number().int(),
    timestamp: z.string(),
    message: z.string(),
  })),
});

export const MissionDashboardResponseSchema = z.object({
  mission: z.object({
    id: z.string(),
    name: z.string(),
    game_mode: z.string(),
    difficulty: z.string(),
    current_day: z.number().int(),
    total_days: z.number().int(),
    crew_count: z.number().int(),
    status: z.string(),
    water: z.number(),
    oxygen: z.number(),
    food: z.number(),
    energy: z.number(),
    build_credits: z.number(),
    buildings: z.array(z.object({
      id: z.string(),
      building_type: z.string(),
      level: z.number().int(),
      quantity: z.number().int(),
      status: z.string(),
    })),
    daily_logs: z.array(z.object({
      id: z.string(),
      day: z.number().int(),
      water_change: z.number(),
      oxygen_change: z.number(),
      food_change: z.number(),
      energy_change: z.number(),
      build_credits_change: z.number(),
      event_description: z.string().optional(),
      created_at: z.string(),
    })),
    base: z.object({
      id: z.string(),
      name: z.string(),
      condition: z.number(),
      capacity: z.number().int(),
      maintenance_status: z.string(),
      created_at: z.string(),
    }),
  }),
  resources: z.object({
    water: z.number(),
    oxygen: z.number(),
    food: z.number(),
    energy: z.number(),
    build_credits: z.number(),
    current_day: z.number().int(),
    mission_status: z.string(),
    days_remaining: z.number().int(),
    base_name: z.string(),
    base_condition: z.number(),
    base_capacity: z.number().int(),
  }),
  buildings: z.array(z.object({
    building_type: z.string(),
    level: z.number().int(),
    quantity: z.number().int(),
    status: z.string(),
    production: z.record(z.string(), z.number()).optional(),
  })),
  next_day_available: z.boolean(),
  last_event: z.any().nullable(),
});

// Advance day response
export const AdvanceDayResponseSchema = z.object({
  id: z.string(),
  name: z.string(),
  game_mode: z.string(),
  total_days: z.number().int(),
  current_day: z.number().int(),
  crew_count: z.number().int(),
  resources: z.record(z.string(), z.number()),
  buildings: z.array(z.object({
    id: z.string(),
    type: z.string(),
    level: z.number().int(),
    status: z.string(),
    production: z.record(z.string(), z.number()).optional(),
    cost: z.record(z.string(), z.number()).optional(),
  })),
  logs: z.array(z.object({
    day: z.number().int(),
    timestamp: z.string(),
    message: z.string(),
  })),
  events: z.array(z.object({
    id: z.string(),
    type: z.string(),
    description: z.string(),
    probability: z.number(),
    severity: z.string(),
    status: z.string(),
  })).optional(),
});

// Type exports
export type MissionCreate = z.infer<typeof MissionCreateSchema>;
export type MissionDetailResponse = z.infer<typeof MissionDetailResponseSchema>;
export type MissionDashboardResponse = z.infer<typeof MissionDashboardResponseSchema>;

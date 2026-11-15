import { z } from 'zod';

// Greenhouse status response schema
export const GreenhouseResponseSchema = z.object({
  id: z.number().int(),
  building_type: z.string(),
  level: z.number().int(),
  quantity: z.number().int(),
  status: z.string(),
  condition: z.number(),
  operational_status: z.string(),
  daily_production: z.record(z.string(), z.number()),
  upgrade_cost: z.record(z.string(), z.number()),
  repair_cost: z.record(z.string(), z.number()),
  available_actions: z.array(z.string()),
  effect_description: z.string(),
  greenhouse_status: z.object({
    crop_type: z.union([z.literal('lettuce'), z.literal('potato')]).nullable(),
    status: z.union([
      z.literal('empty'), 
      z.literal('growing'), 
      z.literal('ready_to_harvest'),
      z.literal('harvested')
    ]),
    growth_progress: z.number().int(),
    total_growth_days: z.number().int(),
    expected_harvest_day: z.number().int().nullable(),
    harvest_food: z.number(),
    harvest_score: z.number(),
    required_water: z.number(),
    required_energy: z.number()
  }).optional()
});

// Plant crop request schema
export const PlantCropRequestSchema = z.object({
  crop_type: z.union([z.literal('lettuce'), z.literal('potato')])
});

// Harvest crop response schema
export const HarvestCropResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  updated_resources: z.record(z.string(), z.number()),
  greenhouse_status: z.object({
    crop_type: z.union([z.literal('lettuce'), z.literal('potato')]).nullable(),
    status: z.union([
      z.literal('empty'), 
      z.literal('growing'), 
      z.literal('ready_to_harvest'),
      z.literal('harvested')
    ]),
    growth_progress: z.number().int(),
    total_growth_days: z.number().int(),
    expected_harvest_day: z.number().int().nullable(),
    harvest_food: z.number(),
    harvest_score: z.number(),
    required_water: z.number(),
    required_energy: z.number()
  }),
  food_added: z.number(),
  score_added: z.number()
});

// Type exports
export type GreenhouseResponse = z.infer<typeof GreenhouseResponseSchema>;
export type PlantCropRequest = z.infer<typeof PlantCropRequestSchema>;
export type HarvestCropResponse = z.infer<typeof HarvestCropResponseSchema>;
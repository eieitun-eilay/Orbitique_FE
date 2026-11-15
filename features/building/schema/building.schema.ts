import { z } from 'zod';

// Build structure request schema
export const BuildRequestSchema = z.object({
  building_type: z.string(),
  level: z.number().int().default(1),
  quantity: z.number().int().default(1)
});

// Build structure response schema
export const BuildResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  updated_resources: z.record(z.string(), z.number()),
});

// Upgrade building request schema
export const UpgradeRequestSchema = z.object({
  building_id: z.number().int(),
  level: z.number().int()
});

// Repair building response schema
export const RepairResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  updated_resources: z.record(z.string(), z.number()),
});

// Building detail response schema
export const BuildingDetailResponseSchema = z.object({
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
  effect_description: z.string()
});

// Building list response schema
export const BuildingResponseSchema = z.object({
  id: z.number().int(),
  building_type: z.string(),
  level: z.number().int(),
  quantity: z.number().int(),
  status: z.string()
});

// Base overview response schema
export const BaseResponseSchema = z.object({
  name: z.string(),
  condition: z.string(),
  capacity: z.number().int(),
  maintenance_status: z.string(),
  last_maintenance: z.string().optional(),
});

// Type exports
export type BuildRequest = z.infer<typeof BuildRequestSchema>;
export type BuildResponse = z.infer<typeof BuildResponseSchema>;
export type UpgradeRequest = z.infer<typeof UpgradeRequestSchema>;
export type RepairResponse = z.infer<typeof RepairResponseSchema>;
export type BuildingDetailResponse = z.infer<typeof BuildingDetailResponseSchema>;
export type BuildingResponse = z.infer<typeof BuildingResponseSchema>;
export type BaseResponse = z.infer<typeof BaseResponseSchema>;
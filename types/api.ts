import { z } from 'zod';

import { 
  MissionCreateSchema, 
  MissionDetailResponseSchema, 
  MissionDashboardResponseSchema,
  AdvanceDayResponseSchema
} from '@/features/mission/schema/mission.schema';

// Core API response schemas
export const WelcomeResponseSchema = z.object({
  name: z.string(),
  version: z.string(),
  status: z.string(),
});

export const HealthResponseSchema = z.object({
  status: z.string(),
  uptime: z.number(),
  timestamp: z.string(),
});

import { 
  BuildRequestSchema, 
  BuildResponseSchema, 
  UpgradeRequestSchema, 
  RepairResponseSchema, 
  BuildingDetailResponseSchema, 
  BuildingResponseSchema, 
  BaseResponseSchema 
} from '@/features/building/schema/building.schema';

import { 
  GreenhouseResponseSchema, 
  PlantCropRequestSchema, 
  HarvestCropResponseSchema 
} from '@/features/greenhouse/schema/greenhouse.schema';

// Type exports
export type WelcomeResponse = z.infer<typeof WelcomeResponseSchema>;
export type HealthResponse = z.infer<typeof HealthResponseSchema>;
export type MissionCreate = z.infer<typeof MissionCreateSchema>;
export type MissionDetailResponse = z.infer<typeof MissionDetailResponseSchema>;
export type BuildRequest = z.infer<typeof BuildRequestSchema>;
export type BuildResponse = z.infer<typeof BuildResponseSchema>;
export type AdvanceDayResponse = z.infer<typeof AdvanceDayResponseSchema>;
//export type EventDecisionRequest = z.infer<typeof EventDecisionRequestSchema>;
// export type EventDecisionResponse = z.infer<typeof EventDecisionResponseSchema>;
// export type GameConfigResponse = z.infer<typeof GameConfigResponseSchema>;
export type MissionDashboardResponse = z.infer<typeof MissionDashboardResponseSchema>;
export type BaseResponse = z.infer<typeof BaseResponseSchema>;
export type BuildingResponse = z.infer<typeof BuildingResponseSchema>;
export type UpgradeRequest = z.infer<typeof UpgradeRequestSchema>;
export type RepairResponse = z.infer<typeof RepairResponseSchema>;
export type BuildingDetailResponse = z.infer<typeof BuildingDetailResponseSchema>;
export type MissionLogsResponse = z.infer<typeof MissionDetailResponseSchema>;
export type GreenhouseResponse = z.infer<typeof GreenhouseResponseSchema>;
export type PlantCropRequest = z.infer<typeof PlantCropRequestSchema>;
export type HarvestCropResponse = z.infer<typeof HarvestCropResponseSchema>;
// Building API response types
export type BuildingListResponse = BuildingResponse[];
export type BuildingDetailResponseWithGreenhouse = z.infer<typeof GreenhouseResponseSchema>;

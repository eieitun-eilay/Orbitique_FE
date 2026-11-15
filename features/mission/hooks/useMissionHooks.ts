import { useCommonGetQuery } from '../../../common/hooks/useCommonGetQuery';
import { useCommonMutation } from '../../../common/hooks/useCommonMutation';
import {
  MissionCreate,
  MissionDetailResponse,
  BuildRequest,
  BuildResponse,
  AdvanceDayResponse,
  MissionDashboardResponse,
  BuildingResponse,
  UpgradeRequest,
  RepairResponse,
  BuildingDetailResponse,
  MissionLogsResponse,
  GreenhouseResponse,
  PlantCropRequest,
} from '@/types/api';
import { missionService, buildingService } from '@/services';
import { greenhouseService } from '@/services/greenhouse/greenhouse.service';

// Mission management
export function useCreateMission() {
  return useCommonMutation<MissionCreate, MissionDetailResponse>({
    mutationFn: missionService.createMission,
    mutationKey: ['create-mission'],
  });
}

export function useMissionDetails(missionId: string | undefined) {
  return useCommonGetQuery<MissionDetailResponse>({
    queryKey: ['mission-details', missionId],
    queryFn: () => missionService.getMissionDetails(missionId!),
    enabled: !!missionId,
  });
}

// Build structure
export function useBuildStructure(missionId: string | undefined) {
  return useCommonMutation<BuildRequest, BuildResponse>({
    mutationFn: (data) => buildingService.buildStructure(missionId!, data),
    mutationKey: ['build-structure', missionId],
  });
}

// Advance day
export function useAdvanceDay(missionId: string | undefined) {
  return useCommonMutation<void, AdvanceDayResponse>({    
    mutationFn: () => missionService.advanceDay(missionId!),
    mutationKey: ['advance-day', missionId],
  });
}

// Plant greenhouse crop
export function usePlantCrop(missionId: string | undefined, buildingId: string | undefined) {
  return useCommonMutation<PlantCropRequest, GreenhouseResponse>({
    mutationFn: (data) => greenhouseService.plantCrop(missionId!, buildingId!, data),
    mutationKey: ['plant-crop', missionId, buildingId],
  });
}

// Event decision
// export function useEventDecision(missionId: string | undefined) {
//   return useCommonMutation<EventDecisionRequest, EventDecisionResponse>({
//     mutationFn: (data) => missionService.makeEventDecision(missionId!, data),
//     mutationKey: ['event-decision', missionId],
//   });
// }

// Game configuration
// export function useGameConfig() {
//   return useCommonGetQuery<GameConfigResponse>({
//     queryKey: ['game-config'],
//     queryFn: () => missionService.getGameConfig(),
//   });
// }

// Mission dashboard
export function useMissionDashboard(missionId: string | undefined) {
  return useCommonGetQuery<MissionDashboardResponse>({
    queryKey: ['mission-dashboard', missionId],
    queryFn: () => missionService.getMissionDashboard(missionId!),
    enabled: !!missionId,
  });
}

// Base overview
// export function useBaseOverview(missionId: string | undefined) {
//   return useCommonGetQuery<BaseResponse>({
//     queryKey: ['base-overview', missionId],
//     queryFn: () => missionService.getBaseOverview(missionId!),
//     enabled: !!missionId,
//   });
// }

// Building list
export function useBuildingList(missionId: string | undefined) {
  return useCommonGetQuery<BuildingResponse[]>({
    queryKey: ['building-list', missionId],
    queryFn: () => buildingService.getBuildingList(missionId!),
    enabled: !!missionId,
  });
}

// Upgrade building
export function useUpgradeBuilding(missionId: string | undefined, buildingId: string | undefined) {
  return useCommonMutation<UpgradeRequest, BuildResponse>({
    mutationFn: (data) => buildingService.upgradeBuilding(missionId!, buildingId!, data),
    mutationKey: ['upgrade-building', missionId, buildingId],
  });
}

// Repair building
export function useRepairBuilding(missionId: string | undefined, buildingId: string | undefined) {
  return useCommonMutation<void, RepairResponse>({
    mutationFn: () => buildingService.repairBuilding(missionId!, buildingId!),
    mutationKey: ['repair-building', missionId, buildingId],
  });
}

// Building detail
export function useBuildingDetail(missionId: string | undefined, buildingId: string | undefined) {
  return useCommonGetQuery<BuildingDetailResponse>({
    queryKey: ['building-detail', missionId, buildingId],
    queryFn: () => buildingService.getBuildingDetail(missionId!, buildingId!),
    enabled: !!missionId && !!buildingId,
  });
}

// Mission logs
export function useMissionLogs(missionId: string | undefined) {
  return useCommonGetQuery<MissionLogsResponse>({
    queryKey: ['mission-logs', missionId],
    queryFn: () => missionService.getMissionLogs(missionId!),
    enabled: !!missionId,
  });
}

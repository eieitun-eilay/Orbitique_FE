import { useCommonGetQuery } from '../../../common/hooks/useCommonGetQuery';
import { useCommonMutation } from '../../../common/hooks/useCommonMutation';
import {
  BuildingResponse,
  BuildResponse,
  UpgradeRequest,
  RepairResponse,
  BuildingDetailResponse,
} from '@/types/api';
import { buildingService } from '@/services';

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

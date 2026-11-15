import { useCommonGetQuery } from '@/common/hooks/useCommonGetQuery';
import { useCommonMutation } from '@/common/hooks/useCommonMutation';
import {
  GreenhouseResponse,
  PlantCropRequest,
  HarvestCropResponse,
} from '@/types/api';
import { greenhouseService } from '@/services/greenhouse/greenhouse.service';

// Get greenhouse status
export function useGreenhouseStatus(missionId: string | undefined, buildingId: string | undefined) {
  return useCommonGetQuery<GreenhouseResponse>({
    queryKey: ['greenhouse-status', missionId, buildingId],
    queryFn: () => greenhouseService.getGreenhouseStatus(missionId!, buildingId!),
    enabled: !!missionId && !!buildingId,
  });
}

// Plant crop
export function usePlantCrop(missionId: string | undefined, buildingId: string | undefined) {
  console.log('[DEBUG] usePlantCrop hook initialized with missionId:', missionId, 'buildingId:', buildingId);
  
  return useCommonMutation<PlantCropRequest, GreenhouseResponse>({ 
    mutationFn: (data) => {
      console.log('[DEBUG] plantCrop mutationFn called with data:', data);
      console.log('[DEBUG] plantCrop mutationFn calling greenhouseService.plantCrop with missionId:', missionId!, 'buildingId:', buildingId!);
      return greenhouseService.plantCrop(missionId!, buildingId!, data);
    },
    mutationKey: ['plant-crop', missionId, buildingId],
    
    onSuccess: (response, variables) => {
      console.log('[DEBUG] plantCrop mutation succeeded with response:', response);
      console.log('[DEBUG] plantCrop mutation variables:', variables);
    },
    
    onError: (error) => {
      console.error('[DEBUG] plantCrop mutation failed with error:', error);
    },
  });
}

// Harvest crop
export function useHarvestCrop(missionId: string | undefined, buildingId: string | undefined) {
  return useCommonMutation<void, HarvestCropResponse>({
    mutationFn: () => greenhouseService.harvestCrop(missionId!, buildingId!),
    mutationKey: ['harvest-crop', missionId, buildingId],
  });
}
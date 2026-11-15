import { client } from '@/common/lib/axios/client';
import {
  GreenhouseResponse,
  PlantCropRequest,
  HarvestCropResponse,
} from '@/types/api';
import { API_ENDPOINTS } from '@/common/constants/api';
import { replaceUrlParams } from '@/common/utils/api_url';

export const greenhouseService = {
  // Get greenhouse status
  getGreenhouseStatus: async (missionId: string, buildingId: string): Promise<GreenhouseResponse> => {
    const url = replaceUrlParams(API_ENDPOINTS.GREENHOUSE_STATUS, { 
      mission_id: missionId.toString(), 
      building_id: buildingId.toString() 
    });
    const response = await client.get(url);
    return response.data;
  },

  // Plant crop
  plantCrop: async (missionId: string, buildingId: string, data: PlantCropRequest): Promise<GreenhouseResponse> => {
    console.log('[DEBUG] greenhouseService.plantCrop called with missionId:', missionId, 'buildingId:', buildingId, 'data:', data);
    
    const url = replaceUrlParams(API_ENDPOINTS.GREENHOUSE_PLANT, { 
      mission_id: missionId.toString(), 
      building_id: buildingId.toString() 
    });
    console.log('[DEBUG] greenhouseService.plantCrop resolved URL:', url);
    
    try {
      const response = await client.post(url, data);
      console.log('[DEBUG] greenhouseService.plantCrop successful response:', response.data);
      return response.data;
    } catch (error) {
      console.error('[DEBUG] greenhouseService.plantCrop failed with error:', error);
      throw error;
    }
  },

  // Harvest crop
  harvestCrop: async (missionId: string, buildingId: string): Promise<HarvestCropResponse> => {
    const url = replaceUrlParams(API_ENDPOINTS.GREENHOUSE_HARVEST, { 
      mission_id: missionId.toString(), 
      building_id: buildingId.toString() 
    });
    const response = await client.post(url);
    return response.data;
  },
};
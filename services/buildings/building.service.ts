import { client } from '@/common/lib/axios/client';
import {
  BuildRequest,
  BuildResponse,
  BuildingResponse,
  UpgradeRequest,
  RepairResponse,
  BuildingDetailResponse,
} from '@/types/api';
import { API_ENDPOINTS } from '@/common/constants/api';
import { replaceUrlParams } from '@/common/utils/api_url';

export const buildingService = {
  // Building list
  getBuildingList: async (missionId: string): Promise<BuildingResponse[]> => {
    const url = replaceUrlParams(API_ENDPOINTS.MISSION_BUILDINGS, { mission_id: missionId });
    const response = await client.get(url);
    return response.data;
  },

  // Build structure
  buildStructure: async (missionId: string, buildData: BuildRequest): Promise<BuildResponse> => {
    const url = replaceUrlParams(API_ENDPOINTS.MISSION_BUILD, { mission_id: missionId });
    const response = await client.post(url, buildData);
    return response.data;
  },

  // Upgrade building
  upgradeBuilding: async (
    missionId: string,
    buildingId: string,
    upgradeData: UpgradeRequest
  ): Promise<BuildResponse> => {
    const url = replaceUrlParams(API_ENDPOINTS.MISSION_BUILDING_UPGRADE, { mission_id: missionId, building_id: buildingId });
    const response = await client.patch(url, upgradeData);
    return response.data;
  },

  // Repair building
  repairBuilding: async (missionId: string, buildingId: string): Promise<RepairResponse> => {
    const url = replaceUrlParams(API_ENDPOINTS.MISSION_BUILDING_REPAIR, { mission_id: missionId, building_id: buildingId });
    const response = await client.post(url);
    return response.data;
  },

  // Building detail
  getBuildingDetail: async (
    missionId: string,
    buildingId: string
  ): Promise<BuildingDetailResponse> => {
    const url = replaceUrlParams(API_ENDPOINTS.MISSION_BUILDING_DETAIL, { mission_id: missionId, building_id: buildingId });
    const response = await client.get(url);
    return response.data;
  }
};

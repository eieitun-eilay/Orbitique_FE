import { client } from '@/common/lib/axios/client';
import {
  MissionCreate,
  MissionDetailResponse,
  AdvanceDayResponse,
  MissionDashboardResponse,
  BaseResponse,
  MissionLogsResponse,
} from '@/types/api';
import { API_ENDPOINTS } from '@/common/constants/api';
import { replaceUrlParams } from '@/common/utils/api_url';

export const missionService = {
  // Mission management
  createMission: async (missionData: MissionCreate): Promise<MissionDetailResponse> => {
    const response = await client.post(API_ENDPOINTS.MISSIONS, missionData);
    return response.data;
  },

  getMissionDetails: async (missionId: string): Promise<MissionDetailResponse> => {
    const url = replaceUrlParams(API_ENDPOINTS.MISSION_DETAILS, { mission_id: missionId });
    const response = await client.get(url);
    return response.data;
  },

  // Advance day
  advanceDay: async (missionId: string): Promise<AdvanceDayResponse> => {
    const url = replaceUrlParams(API_ENDPOINTS.MISSION_ADVANCE_DAY, { mission_id: missionId });
    const response = await client.post(url);
    return response.data;
  },

  // Event decision
  // makeEventDecision: async (
  //   missionId: string,
  //   decisionData: EventDecisionRequest
  // ): Promise<EventDecisionResponse> => {
  //   const url = replaceUrlParams(API_ENDPOINTS.MISSION_EVENTS_DECISION, { mission_id: missionId });
  //   const response = await client.post(url, decisionData);
  //   return response.data;
  // },

  // Game configuration
  // getGameConfig: async (): Promise<GameConfigResponse> => {
  //   const response = await client.get(API_ENDPOINTS.MISSION_CONFIG);
  //   return response.data;
  // },

  // Mission dashboard
  getMissionDashboard: async (missionId: string): Promise<MissionDashboardResponse> => {
    const url = replaceUrlParams(API_ENDPOINTS.MISSION_DASHBOARD, { mission_id: missionId });
    const response = await client.get(url);
    return response.data;
  },

  // Base overview
  getBaseOverview: async (missionId: string): Promise<BaseResponse> => {
    const url = replaceUrlParams(API_ENDPOINTS.MISSION_BASE, { mission_id: missionId });
    const response = await client.get(url);
    return response.data;
  },

  // Mission logs
  getMissionLogs: async (missionId: string): Promise<MissionLogsResponse> => {
    const url = replaceUrlParams(API_ENDPOINTS.MISSION_LOGS, { mission_id: missionId });
    const response = await client.get(url);
    return response.data;
  }
};

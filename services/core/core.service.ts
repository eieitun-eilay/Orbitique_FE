import { client } from '@/common/lib/axios/client';

import { API_ENDPOINTS } from '@/common/constants/api';
import { WelcomeResponse, HealthResponse } from '@/types/api';

// Core endpoints
export const coreService = {
  // Root endpoint
  getRoot: async (): Promise<WelcomeResponse> => {
    const response = await client.get(API_ENDPOINTS.ROOT);
    return response.data;
  },

  // Health check
  getHealth: async (): Promise<HealthResponse> => {
    const response = await client.get(API_ENDPOINTS.HEALTH);
    return response.data;
  }
};

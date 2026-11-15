import { useCommonGetQuery } from '../../../common/hooks/useCommonGetQuery';
import { WelcomeResponse, HealthResponse } from '@/types/api';
import { client } from '@/common/lib/axios/client';
import { API_ENDPOINTS } from '@/common/constants/api';

// Root endpoint
export function useRoot() {
  return useCommonGetQuery<WelcomeResponse>({
    queryKey: ['root'],
    queryFn: () => client.get(API_ENDPOINTS.ROOT).then(res => res.data),
  });
}

// Health check
export function useHealth() {
  return useCommonGetQuery<HealthResponse>({
    queryKey: ['health'],
    queryFn: () => client.get(API_ENDPOINTS.HEALTH).then(res => res.data),
  });
}

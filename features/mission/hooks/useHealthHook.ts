import { useCommonGetQuery } from '../../../common/hooks/useCommonGetQuery';
import { HealthResponse } from '@/types/api';
import { client } from '@/common/lib/axios/client';
import { API_ENDPOINTS } from '@/common/constants/api';

export function useHealth() {
  return useCommonGetQuery<HealthResponse>({
    queryKey: ['health'],
    queryFn: () => client.get(API_ENDPOINTS.HEALTH).then(res => res.data),
  });
}

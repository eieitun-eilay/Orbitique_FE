import { useCommonGetQuery } from '../../../common/hooks/useCommonGetQuery';
import { WelcomeResponse } from '@/types/api';
import { client } from '@/common/lib/axios/client';
import { API_ENDPOINTS } from '@/common/constants/api';

export function useRoot() {
  return useCommonGetQuery<WelcomeResponse>({
    queryKey: ['root'],
    queryFn: () => client.get(API_ENDPOINTS.ROOT).then(res => res.data),
  });
}

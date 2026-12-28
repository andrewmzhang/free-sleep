import { getApiClient } from './api';
import { getActiveOrigin } from './serverSelection';
import { useQuery } from '@tanstack/react-query';
import { ServerStatus } from './serverStatusSchema.ts';


export const useServerStatus = (refetchInterval?: number) => {
  return useQuery<ServerStatus>({
    queryKey: ['useServerStatus'],
    queryFn: async () => {
      const response = await getApiClient(getActiveOrigin()).get<ServerStatus>('/serverStatus');
      return response.data;
    },
    refetchInterval,
  });
};

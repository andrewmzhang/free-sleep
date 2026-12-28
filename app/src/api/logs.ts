import { getApiClient } from './api';
import { getActiveOrigin } from './serverSelection';
import { useQuery } from '@tanstack/react-query';

/** Type for log list response */
export type LogList = {
  logs: string[];
};

/** Fetch list of logs */
export const useLogList = () => useQuery<LogList>({
  queryKey: ['useLogList'],
  queryFn: async () => {
    const response = await getApiClient(getActiveOrigin()).get<LogList>('/logs');
    return response.data;
  },
  refetchInterval: 30_000, // Auto-refresh every 30s
});

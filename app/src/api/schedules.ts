import { getApiClient } from './api';
import { getActiveOrigin } from './serverSelection';
import { useQuery } from '@tanstack/react-query';
import { DeepPartial } from 'ts-essentials';
import { Schedules } from '@api/schedulesSchema.ts';


export const useSchedules = () => useQuery<Schedules>({
  queryKey: ['useSchedules'],
  queryFn: async () => {
    const response = await getApiClient(getActiveOrigin()).get<Schedules>('/schedules');
    return response.data;
  },
});


export const postSchedules = (schedules: DeepPartial<Schedules>) => {
  return getApiClient(getActiveOrigin()).post('/schedules', schedules);
};




import { getApiClient } from './api';
import { getActiveOrigin } from './serverSelection';
import { useQuery } from '@tanstack/react-query';
import { DeepPartial } from 'ts-essentials';
import { Settings } from './settingsSchema';


export const useSettings = () => useQuery<Settings>({
  queryKey: ['useSettings'],
  queryFn: async () => {
    const response = await getApiClient(getActiveOrigin()).get<Settings>('/settings');
    return response.data;
  },
});


export const postSettings = (deviceStatus: DeepPartial<Settings>) => {
  return getApiClient(getActiveOrigin()).post('/settings', deviceStatus);
};




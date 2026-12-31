import { getApiClient } from './api';
import { getActiveOrigin } from './serverSelection';
import { QueryObserverResult, useQuery } from '@tanstack/react-query';
import { DeepPartial } from 'ts-essentials';
import { DeviceStatus } from './deviceStatusSchema';


export const getDeviceStatus = async () => {
  return getApiClient(getActiveOrigin()).get<DeviceStatus>('/deviceStatus');
};

// Refetch function returned by useDeviceStatus, shared by components that refresh device status after a write.
export type DeviceStatusRefetch = () => Promise<QueryObserverResult<DeviceStatus>>;

export const useDeviceStatus = () => useQuery<DeviceStatus>({
  queryKey: ['useDeviceStatus'],
  queryFn: async () => {
    const response = await getDeviceStatus();
    return response.data;
  },
  refetchInterval: 30_000,
});


export const postDeviceStatus = (deviceStatus: DeepPartial<DeviceStatus>) => {
  return getApiClient(getActiveOrigin()).post('/deviceStatus', deviceStatus);
};




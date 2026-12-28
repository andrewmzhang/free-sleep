import { useQuery } from '@tanstack/react-query';
import { baseURL, getApiClient, pillowURL } from './api';
import type { DeviceStatus } from './deviceStatusSchema';

// A pillow server is one that reports a non-null pillow label. It is only a candidate when it is a
// different server from baseURL; with the default (pillowURL === baseURL) there is nothing to switch to.
const isPillowServerAvailable = async (): Promise<boolean> => {
  if (pillowURL === baseURL) return false;
  try {
    const response = await getApiClient(pillowURL).get<DeviceStatus>('/deviceStatus');
    return response.data.leftPillowLabel !== null || response.data.rightPillowLabel !== null;
  } catch {
    return false;
  }
};

// Polls the pillow server's device status so the server switch appears or disappears as it becomes reachable.
export const usePillowAvailable = () => useQuery({
  queryKey: ['pillowAvailable'],
  queryFn: isPillowServerAvailable,
  refetchInterval: 30_000,
  retry: false,
});

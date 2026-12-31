import { useQuery } from '@tanstack/react-query';
import { getApiClient } from './api';
import { useServerSelection } from './serverSelection';
import type { DeviceStatus } from './deviceStatusSchema';

// A pillow server is one that reports a non-null pillow label. It is only a candidate when it is a
// different server from the base server; with both addresses the same there is nothing to switch to.
const isPillowServerAvailable = async (): Promise<boolean> => {
  const { baseURL, pillowURL } = useServerSelection.getState();
  if (pillowURL === baseURL) return false;
  try {
    const response = await getApiClient(pillowURL).get<DeviceStatus>('/deviceStatus');
    return response.data.leftPillowLabel !== null || response.data.rightPillowLabel !== null;
  } catch {
    return false;
  }
};

// Polls the pillow server's device status so the server switch appears or disappears as it becomes reachable.
// The key stays the same when addresses change; callers invalidate it so the previous answer stays visible until the new one arrives.
export const PILLOW_AVAILABLE_QUERY_KEY = ['pillowAvailable'] as const;

export const usePillowAvailable = () => useQuery({
  queryKey: PILLOW_AVAILABLE_QUERY_KEY,
  queryFn: isPillowServerAvailable,
  refetchInterval: 30_000,
  retry: false,
});

// True when a pillow address is configured, meaning it differs from the base address.
export const usePillowConfigured = () => useServerSelection((state) => state.pillowURL !== state.baseURL);

// Device status from the pillow server itself, whichever server is active. Disabled when no pillow address is configured.
export const usePillowDeviceStatus = () => {
  const pillowURL = useServerSelection((state) => state.pillowURL);
  const configured = usePillowConfigured();
  return useQuery<DeviceStatus>({
    queryKey: ['pillowDeviceStatus', pillowURL],
    queryFn: async () => (await getApiClient(pillowURL).get<DeviceStatus>('/deviceStatus')).data,
    enabled: configured,
    refetchInterval: 30_000,
    retry: false,
  });
};

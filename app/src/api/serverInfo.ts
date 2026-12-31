import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import serverInfo from '../../../server/src/serverInfo.json';
import semver from 'semver';

export type ServerInfo = {
  version: string;
  branch: string;
  updateAvailable: boolean;
}

type LatestVersion = {
  version: string;
  branch: string;
}

export const getLatestVersion = async () => {
  return axios.get<LatestVersion>(
    'https://raw.githubusercontent.com/andrewmzhang/free-sleep/main/server/src/serverInfo.json'
  );
};


export const useServerInfo = () => useQuery<ServerInfo>({
  queryKey: ['useServerInfo'],
  queryFn: async () => {
    const response = await getLatestVersion();
    const updateAvailable = semver.gt(response.data.version, serverInfo.version);
    return {
      ...response.data,
      updateAvailable
    };
  },
  staleTime: 60_000,
});

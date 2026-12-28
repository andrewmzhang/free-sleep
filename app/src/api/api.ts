import axios, { type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';

const inDev = import.meta.env.VITE_ENV === 'dev';

if (inDev && !import.meta.env.VITE_POD_IP) {
  console.warn(
    'Missing ENV variable: VITE_POD_IP! ' +
    'If you\'d like to run the vite server locally and send API requests to your pod, you can run ' +
    '\'VITE_POD_IP=<YOUR_POD_IP> npm run dev\' ' +
    'ex: \'VITE_POD_IP=<YOUR_POD_IP> npm run dev\''
  );
}
// Build-time defaults. The live values can be changed from the Settings page; see serverSelection.ts.
const defaultBaseURL = inDev && import.meta.env.VITE_POD_IP ? `http://${import.meta.env.VITE_POD_IP}:3000` : `${window.location.origin}`;
const defaultPillowURL: string = import.meta.env.PILLOW_URL || defaultBaseURL;

type TimedRequestConfig = InternalAxiosRequestConfig & { startedAt?: number };

const createApiClient = (origin: string): AxiosInstance => {
  const client = axios.create({
    baseURL: `${origin}/api/`,
  });

  // Logs every REST request made through the client when it succeeds or fails, with the method, URL, and duration.
  client.interceptors.request.use((config: TimedRequestConfig) => {
    config.startedAt = performance.now();
    return config;
  });

  client.interceptors.response.use(
    (response) => {
      const config = response.config as TimedRequestConfig;
      const elapsed = config.startedAt !== undefined ? Math.round(performance.now() - config.startedAt) : undefined;
      // eslint-disable-next-line no-console -- success logging is intentional; the lint config only allows warn/error
      console.log(
        `[api] ${config.method?.toUpperCase()} ${config.url} succeeded (HTTP ${response.status})` +
            (elapsed !== undefined ? ` in ${elapsed}ms` : '')
      );
      return response;
    },
    (error) => {
      const config = error?.config as TimedRequestConfig | undefined;
      const elapsed = config?.startedAt !== undefined ? Math.round(performance.now() - config.startedAt) : undefined;
      const reason = error?.response
        ? `HTTP ${error.response.status}`
        : (error?.message ?? 'unknown error');
      console.error(
        `[api] ${config?.method?.toUpperCase()} ${config?.url} failed (${reason})` +
            (elapsed !== undefined ? ` after ${elapsed}ms` : '')
      );
      return Promise.reject(error);
    }
  );

  return client;
};

// Clients are created on first use rather than at module load, so they are not globals.
// One client is cached per origin.
const apiClients = new Map<string, AxiosInstance>();

export const getApiClient = (origin: string): AxiosInstance => {
  let client = apiClients.get(origin);
  if (!client) {
    client = createApiClient(origin);
    apiClients.set(origin, client);
  }
  return client;
};

export { defaultBaseURL, defaultPillowURL };

import axios, { type InternalAxiosRequestConfig } from 'axios';

const inDev = import.meta.env.VITE_ENV === 'dev';

if (inDev && !import.meta.env.VITE_POD_IP) {
  console.warn(
    'Missing ENV variable: VITE_POD_IP! ' +
    'If you\'d like to run the vite server locally and send API requests to your pod, you can run ' +
    '\'VITE_POD_IP=<YOUR_POD_IP> npm run dev\' ' +
    'ex: \'VITE_POD_IP=<YOUR_POD_IP> npm run dev\''
  );
}
const baseURL = inDev && import.meta.env.VITE_POD_IP ? `http://${import.meta.env.VITE_POD_IP}:3000` : `${window.location.origin}`;

const axiosInstance = axios.create({
  baseURL: `${baseURL}/api/`,
});

type TimedRequestConfig = InternalAxiosRequestConfig & { startedAt?: number };

// Logs every REST request made through axiosInstance when it succeeds or fails, with the method, URL, and duration.
axiosInstance.interceptors.request.use((config: TimedRequestConfig) => {
  config.startedAt = performance.now();
  return config;
});

axiosInstance.interceptors.response.use(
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

export default axiosInstance;
export { baseURL };

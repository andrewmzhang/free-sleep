import path from 'path';

// Device default for DATA_FOLDER. Only used when the environment does not set it.
export const DEFAULT_DATA_FOLDER = '/persistent/free-sleep-data/';

// The data folder from DATA_FOLDER, or the device default.
export function getDataFolder(): string {
  return process.env.DATA_FOLDER?.trim() || DEFAULT_DATA_FOLDER;
}

// Log files are written under <data folder>/logs.
export function getLogDir(): string {
  return path.join(getDataFolder(), 'logs');
}

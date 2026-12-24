import { existsSync, mkdirSync, readFileSync } from 'fs';
import path from 'path';
import logger from './logger.js';
import { getDataFolder } from './paths.js';

// Adjustable base configuration file. Overridable via BASE_CONFIG_PATH; falls back to the default when unset or empty.
const BASE_CONFIG_PATH_DEFAULT = '/persistent/AdjustableBaseConfiguration.json';
const SPECIALIZATION_PATH = '/persistent/deviceinfo/specialization';
const POD3_DAC_SOCK_PATH = '/deviceinfo/dac.sock';

// Reads <data folder>/dac_sock_path.txt, which overrides the dac.sock location when present.
function readDacSockPathOverride(dataFolder: string): string | undefined {
  const filePath = path.join(dataFolder, 'dac_sock_path.txt');
  try {
    if (!existsSync(filePath)) {
      return;
    }

    // Remove all newline characters
    return readFileSync(filePath, 'utf8').replace(/\r?\n/g, '');
  } catch (error) {
    logger.error(error);
  }
}


export enum DeviceSpecialization {
  Pod = 'pod',
  Pillow = 'pillow',
  Unknown = 'unknown',
}

function readSpecialization(): DeviceSpecialization {
  try {
    const value = readFileSync(SPECIALIZATION_PATH, 'utf8').trim().toLowerCase();
    if (value === DeviceSpecialization.Pod) return DeviceSpecialization.Pod;
    if (value === DeviceSpecialization.Pillow) return DeviceSpecialization.Pillow;
    logger.warn(`Unrecognized device specialization '${value}'`);
  } catch (error) {
    logger.debug(`Could not read device specialization: ${error}`);
  }
  return DeviceSpecialization.Unknown;
}


// Reads the environment only. Files and folders are touched later, by ensureDataFolders() or on first access of a getter.
class Config {
  private static instance: Config;
  public readonly dbFolder: string;
  public readonly lowDbFolder: string;
  public readonly remoteDevMode: boolean;
  public readonly baseConfigPath: string;
  private resolvedDacSockPath?: string;
  private resolvedSpecialization?: DeviceSpecialization;


  private constructor() {
    if (!process.env.DATA_FOLDER || !process.env.ENV) {
      throw new Error('Missing DATA_FOLDER || ENV in env');
    }
    this.remoteDevMode = process.env.ENV === 'local';
    this.baseConfigPath = process.env.BASE_CONFIG_PATH?.trim() || BASE_CONFIG_PATH_DEFAULT;
    this.dbFolder = getDataFolder();
    this.lowDbFolder = path.join(this.dbFolder, 'lowdb');
  }

  // Whether the adjustable base configuration file exists.
  public get initBase(): boolean {
    return existsSync(this.baseConfigPath);
  }

  public get specialization(): DeviceSpecialization {
    this.resolvedSpecialization ??= readSpecialization();
    return this.resolvedSpecialization;
  }

  public get dacSockPath(): string {
    this.resolvedDacSockPath ??= this.detectSockPath();
    return this.resolvedDacSockPath;
  }

  // Lets tests point the socket somewhere else.
  public set dacSockPath(value: string) {
    this.resolvedDacSockPath = value;
  }

  // Creates the data and lowdb folders. Call once at startup.
  public ensureDataFolders(): void {
    mkdirSync(this.dbFolder, { recursive: true });
    mkdirSync(this.lowDbFolder, { recursive: true });
  }

  private detectSockPath(): string {
    const configured = readDacSockPathOverride(this.dbFolder);
    if (configured) {
      logger.debug(`'Custom dac.sock path configured, using ${configured}`);
      return configured;
    }

    if (this.remoteDevMode) {
      return path.join(this.dbFolder, 'dac.sock');
    }

    logger.debug('No dac.sock path configured, defaulting to pod 3 path');
    return POD3_DAC_SOCK_PATH;
  }

  public static getInstance(): Config {
    if (!Config.instance) {
      Config.instance = new Config();
    }
    return Config.instance;
  }
}

export default Config.getInstance();

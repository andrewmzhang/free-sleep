import { existsSync, mkdirSync, readFileSync } from 'fs';
import path from 'path';
import logger from './logger.js';
import { getDataFolder } from './paths.js';
// Adjustable base configuration file. Overridable via BASE_CONFIG_PATH; falls back to the default when unset or empty.
const BASE_CONFIG_PATH_DEFAULT = '/persistent/AdjustableBaseConfiguration.json';
const SPECIALIZATION_PATH = '/persistent/deviceinfo/specialization';
const POD3_DAC_SOCK_PATH = '/deviceinfo/dac.sock';
// Reads <data folder>/dac_sock_path.txt, which overrides the dac.sock location when present.
function readDacSockPathOverride(dataFolder) {
    const filePath = path.join(dataFolder, 'dac_sock_path.txt');
    try {
        if (!existsSync(filePath)) {
            return;
        }
        // Remove all newline characters
        return readFileSync(filePath, 'utf8').replace(/\r?\n/g, '');
    }
    catch (error) {
        logger.error(error);
    }
}
export var DeviceSpecialization;
(function (DeviceSpecialization) {
    DeviceSpecialization["Pod"] = "pod";
    DeviceSpecialization["Pillow"] = "pillow";
    DeviceSpecialization["Unknown"] = "unknown";
})(DeviceSpecialization || (DeviceSpecialization = {}));
function readSpecialization() {
    try {
        const value = readFileSync(SPECIALIZATION_PATH, 'utf8').trim().toLowerCase();
        if (value === DeviceSpecialization.Pod)
            return DeviceSpecialization.Pod;
        if (value === DeviceSpecialization.Pillow)
            return DeviceSpecialization.Pillow;
        logger.warn(`Unrecognized device specialization '${value}'`);
    }
    catch (error) {
        logger.debug(`Could not read device specialization: ${error}`);
    }
    return DeviceSpecialization.Unknown;
}
// Reads the environment only. Files and folders are touched later, by ensureDataFolders() or on first access of a getter.
class Config {
    static instance;
    dbFolder;
    lowDbFolder;
    remoteDevMode;
    baseConfigPath;
    resolvedDacSockPath;
    resolvedSpecialization;
    constructor() {
        if (!process.env.DATA_FOLDER || !process.env.ENV) {
            throw new Error('Missing DATA_FOLDER || ENV in env');
        }
        this.remoteDevMode = process.env.ENV === 'local';
        this.baseConfigPath = process.env.BASE_CONFIG_PATH?.trim() || BASE_CONFIG_PATH_DEFAULT;
        this.dbFolder = getDataFolder();
        this.lowDbFolder = path.join(this.dbFolder, 'lowdb');
    }
    // Whether the adjustable base configuration file exists.
    get initBase() {
        return existsSync(this.baseConfigPath);
    }
    get specialization() {
        this.resolvedSpecialization ??= readSpecialization();
        return this.resolvedSpecialization;
    }
    get dacSockPath() {
        this.resolvedDacSockPath ??= this.detectSockPath();
        return this.resolvedDacSockPath;
    }
    // Lets tests point the socket somewhere else.
    set dacSockPath(value) {
        this.resolvedDacSockPath = value;
    }
    // Creates the data and lowdb folders. Call once at startup.
    ensureDataFolders() {
        mkdirSync(this.dbFolder, { recursive: true });
        mkdirSync(this.lowDbFolder, { recursive: true });
    }
    detectSockPath() {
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
    static getInstance() {
        if (!Config.instance) {
            Config.instance = new Config();
        }
        return Config.instance;
    }
}
export default Config.getInstance();

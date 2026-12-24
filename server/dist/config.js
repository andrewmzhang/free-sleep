import { existsSync, mkdirSync, readFileSync } from 'fs';
import logger from './logger.js';
// Adjustable base configuration file. Overridable via BASE_CONFIG_PATH; falls back to the default when unset or empty.
export const BASE_CONFIG_PATH = process.env.BASE_CONFIG_PATH?.trim() || '/persistent/AdjustableBaseConfiguration.json';
function checkIfDacSockPathConfigured() {
    try {
        // Check if the file exists
        const filePath = `${process.env.DATA_FOLDER || '/persistent/free-sleep-data/'}dac_sock_path.txt`;
        if (!existsSync(filePath)) {
            logger.debug(`dac.sock path not configured, defaulting to pod 3 path...`);
            return;
        }
        const data = readFileSync(filePath, 'utf8');
        // Remove all newline characters
        return data.replace(/\r?\n/g, '');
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
const SPECIALIZATION_PATH = '/persistent/deviceinfo/specialization';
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
const FIRMWARE_MAP = {
    remoteDevMode: {
        dacLocation: `${process.env.DATA_FOLDER}/dac.sock`,
    },
    pod3FirmwareReset: {
        dacLocation: '/deviceinfo/dac.sock',
    },
    pod4FirmwareReset: {
        dacLocation: '/persistent/deviceinfo/dac.sock',
    },
};
class Config {
    static instance;
    dbFolder;
    lowDbFolder;
    remoteDevMode;
    initBase;
    specialization;
    dacSockPath;
    constructor() {
        if (!process.env.DATA_FOLDER || !process.env.ENV) {
            throw new Error('Missing DATA_FOLDER || ENV in env');
        }
        this.remoteDevMode = process.env.ENV === 'local';
        this.initBase = existsSync(BASE_CONFIG_PATH);
        this.specialization = readSpecialization();
        this.dacSockPath = this.detectSockPath();
        this.dbFolder = process.env.DATA_FOLDER;
        this.lowDbFolder = `${this.dbFolder}lowdb/`;
        // Ensure directories exist
        mkdirSync(this.dbFolder, { recursive: true });
        mkdirSync(this.lowDbFolder, { recursive: true });
    }
    detectSockPath() {
        const dacSockPath = checkIfDacSockPathConfigured();
        if (dacSockPath) {
            logger.debug(`'Custom dac.sock path configured, using ${dacSockPath}`);
            return dacSockPath;
        }
        else if (!this.remoteDevMode) {
            logger.debug('No dac.sock path configured, defaulting to pod 3 path');
            return FIRMWARE_MAP.pod3FirmwareReset.dacLocation;
        }
        else if (this.remoteDevMode) {
            return FIRMWARE_MAP.remoteDevMode.dacLocation;
        }
        else {
            throw new Error('Error - Did not detect device firmware');
        }
    }
    static getInstance() {
        if (!Config.instance) {
            Config.instance = new Config();
        }
        return Config.instance;
    }
}
export default Config.getInstance();

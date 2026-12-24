# free-sleep deploy

## Applying the deploy diff

The diff below contains the changes between the previous deploy branch contents
and the current deploy branch (sans this README.md and deploy.diff itself).

To apply it, copy and paste the block below into a terminal:

```sh
# Switch to dac user and change into repo root:
sudo su - dac
cd ~/

# Apply the diff
patch -p1 --dry-run <<'PATCH'
--- a/free-sleep/server/dist/8sleep/bluetoothctlProcess.js
+++ b/free-sleep/server/dist/8sleep/bluetoothctlProcess.js
@@ -1,20 +1,32 @@
 import { spawn } from 'child_process';
-import { existsSync } from 'fs';
+import { accessSync, constants, statSync } from 'fs';
 import { delimiter, join } from 'path';
 const BLUETOOTH_CTL_BINARY = 'bluetoothctl';
+// True when `file` is a regular file the current user can execute.
+function isExecutableFile(file) {
+    try {
+        if (!statSync(file).isFile())
+            return false;
+        accessSync(file, constants.X_OK);
+        return true;
+    }
+    catch {
+        return false;
+    }
+}
 // Returns true when an executable named `binary` exists in any PATH directory.
 function isBinaryOnPath(binary) {
     const pathDirs = (process.env.PATH || '').split(delimiter).filter(Boolean);
-    return pathDirs.some((dir) => existsSync(join(dir, binary)));
+    return pathDirs.some((dir) => isExecutableFile(join(dir, binary)));
 }
-// Throws at startup when bluetoothctl is neither installed nor replaced by a registered dummy.
+// Throws at startup when bluetoothctl is not installed.
 export function assertBluetoothCtlAvailable() {
     if (isBinaryOnPath(BLUETOOTH_CTL_BINARY))
         return;
     throw new Error(`${BLUETOOTH_CTL_BINARY} not found on PATH`);
 }
-// Spawns bluetoothctl, or asks the registered dummy for a stand-in process when one is enabled.
+// Spawns bluetoothctl directly. No shell is involved, so the PATH lookup is the only resolution step.
 export function spawnBluetoothCtl() {
     assertBluetoothCtlAvailable();
-    return spawn(BLUETOOTH_CTL_BINARY, [], { shell: true });
+    return spawn(BLUETOOTH_CTL_BINARY, []);
 }
--- a/free-sleep/server/dist/8sleep/frankenServer.js
+++ b/free-sleep/server/dist/8sleep/frankenServer.js
@@ -198,7 +198,6 @@
      * @param data - The bytes to write.
      */
     async write(data) {
-        // @ts-ignore
         await toPromise(cb => this.socket.write(data, cb));
     }
 }
--- a/free-sleep/server/dist/8sleep/loadDeviceStatus.js
+++ b/free-sleep/server/dist/8sleep/loadDeviceStatus.js
@@ -69,8 +69,7 @@
     // Convert hex string to a buffer
     const cborBuffer = Buffer.from(rawSettings.replace(/"/g, ''), 'hex');
     const decoded = cbor.decode(cborBuffer);
-    // @ts-ignore
-    const renamedDecoded = _.mapKeys(decoded, (value, key) => SETTINGS_KEY_MAPPING[key] || key);
+    const renamedDecoded = _.mapKeys(decoded, (_value, key) => SETTINGS_KEY_MAPPING[key] || key);
     return renamedDecoded;
 };
 const detectCoverVersion = (sensorLabel) => {
@@ -177,18 +176,19 @@
     };
     if (getGestures) {
         try {
-            // @ts-expect-error - fields get populated below
-            deviceStatus.left.taps = {};
-            // @ts-expect-error - fields get populated below
-            deviceStatus.right.taps = {};
+            // Gesture counts the device did not report stay unset.
+            const leftTaps = {};
+            const rightTaps = {};
             for (const field of GestureSchema.options) {
                 const data = rawDeviceData[field];
                 if (!data)
                     continue;
                 const taps = JSON.parse(data);
-                deviceStatus.left.taps[field] = taps.l;
-                deviceStatus.right.taps[field] = taps.r;
+                leftTaps[field] = taps.l;
+                rightTaps[field] = taps.r;
             }
+            deviceStatus.left.taps = leftTaps;
+            deviceStatus.right.taps = rightTaps;
         }
         catch (error) {
             logger.error(error);
--- a/free-sleep/server/dist/8sleep/trimixBaseControl.js
+++ b/free-sleep/server/dist/8sleep/trimixBaseControl.js
@@ -1,7 +1,7 @@
 import { readFile } from 'fs/promises';
 import memoryDB from '../db/memoryDB.js';
 import logger from '../logger.js';
-import { BASE_CONFIG_PATH } from '../config.js';
+import config from '../config.js';
 import { assertBluetoothCtlAvailable, spawnBluetoothCtl } from './bluetoothctlProcess.js';
 const INIT_RETRY_DELAY_MS = 30_000; // Delay between base initialization retries.
 // --- Angle-to-Ticks conversion maps from C# source ---
@@ -214,13 +214,13 @@
         if (!configLoaded) {
             this.initializationAttempts++;
             if (this.initializationAttempts <= this.maxInitializationAttempts) {
-                logger.warn(`Failed to load base configuration from ${BASE_CONFIG_PATH}: ${this.lastConfigLoadError}. ` +
+                logger.warn(`Failed to load base configuration from ${config.baseConfigPath}: ${this.lastConfigLoadError}. ` +
                     `Attempt ${this.initializationAttempts}/${this.maxInitializationAttempts}. Retrying in ${INIT_RETRY_DELAY_MS / 1000}s...`);
                 setTimeout(() => this.initialize(), INIT_RETRY_DELAY_MS);
                 return;
             }
             else {
-                logger.warn(`Base configuration could not be loaded from ${BASE_CONFIG_PATH} after maximum attempts ` +
+                logger.warn(`Base configuration could not be loaded from ${config.baseConfigPath} after maximum attempts ` +
                     `(last error: ${this.lastConfigLoadError}). Base control will be disabled.`);
                 this._isConfigured = false;
                 this.updateMemoryDBStatus();
@@ -236,13 +236,13 @@
      */
     async loadConfiguration() {
         try {
-            const configData = await readFile(BASE_CONFIG_PATH, 'utf-8');
-            const config = JSON.parse(configData);
-            if (typeof config.Address !== 'string' || config.Address === '') {
+            const configData = await readFile(config.baseConfigPath, 'utf-8');
+            const baseConfig = JSON.parse(configData);
+            if (typeof baseConfig.Address !== 'string' || baseConfig.Address === '') {
                 throw new Error('"Address" is missing or not a non-empty string');
             }
-            this.baseConfig = config;
-            this.baseAddress = config.Address;
+            this.baseConfig = baseConfig;
+            this.baseAddress = baseConfig.Address;
             const macForPath = this.baseAddress.replace(/:/g, '_');
             this.notifyCharacteristicPath = `/org/bluez/hci0/dev_${macForPath}/service0008/char0009`;
             this.writeCharacteristicPath = `/org/bluez/hci0/dev_${macForPath}/service0008/char000f`;
--- a/free-sleep/server/dist/8sleep/wifiSignalStrength.js
+++ b/free-sleep/server/dist/8sleep/wifiSignalStrength.js
@@ -2,13 +2,12 @@
 import logger from '../logger.js';
 function execAsync(cmd) {
     return new Promise((resolve) => {
-        exec(cmd, { timeout: 2000 }, (error, stdout, stderr) => {
+        exec(cmd, { timeout: 2000 }, (error, stdout) => {
             if (error) {
-                return resolve({ ok: false, error: error.message.trim() });
-            }
-            if (stderr) {
-                return resolve({ ok: false, error: stderr.trim() });
+                resolve({ ok: false, error: error.message.trim() });
+                return;
             }
+            // stderr is ignored: nmcli can print warnings while stdout is still valid.
             resolve({ ok: true, stdout: stdout.trim() });
         });
     });
@@ -16,23 +15,22 @@
 export let WIFI_SIGNAL_STRENGTH = 0;
 export async function loadWifiSignalStrength() {
     try {
-        const result = await execAsync(`nmcli -t -f ACTIVE,SSID,SIGNAL dev wifi`);
-        // @ts-expect-error
+        const result = await execAsync('nmcli -t -f ACTIVE,SSID,SIGNAL dev wifi');
         if (!result.ok) {
             return 0;
         }
-        // @ts-expect-error
         const activeLine = result.stdout
             .split('\n')
             .find((line) => line.startsWith('yes:'));
         if (!activeLine) {
             return 0;
         }
-        const parts = activeLine.split(':');
-        WIFI_SIGNAL_STRENGTH = Number(parts[2]) || 0;
+        // SIGNAL is the last field. SSIDs can contain escaped colons, so do not index by position.
+        WIFI_SIGNAL_STRENGTH = Number(activeLine.split(':').at(-1)) || 0;
         return WIFI_SIGNAL_STRENGTH;
     }
     catch (error) {
         logger.error(error);
+        return 0;
     }
 }
--- a/free-sleep/server/dist/config.js
+++ b/free-sleep/server/dist/config.js
@@ -1,18 +1,20 @@
 import { existsSync, mkdirSync, readFileSync } from 'fs';
+import path from 'path';
 import logger from './logger.js';
+import { getDataFolder } from './paths.js';
 // Adjustable base configuration file. Overridable via BASE_CONFIG_PATH; falls back to the default when unset or empty.
-export const BASE_CONFIG_PATH = process.env.BASE_CONFIG_PATH?.trim() || '/persistent/AdjustableBaseConfiguration.json';
-function checkIfDacSockPathConfigured() {
+const BASE_CONFIG_PATH_DEFAULT = '/persistent/AdjustableBaseConfiguration.json';
+const SPECIALIZATION_PATH = '/persistent/deviceinfo/specialization';
+const POD3_DAC_SOCK_PATH = '/deviceinfo/dac.sock';
+// Reads <data folder>/dac_sock_path.txt, which overrides the dac.sock location when present.
+function readDacSockPathOverride(dataFolder) {
+    const filePath = path.join(dataFolder, 'dac_sock_path.txt');
     try {
-        // Check if the file exists
-        const filePath = `${process.env.DATA_FOLDER || '/persistent/free-sleep-data/'}dac_sock_path.txt`;
         if (!existsSync(filePath)) {
-            logger.debug(`dac.sock path not configured, defaulting to pod 3 path...`);
             return;
         }
-        const data = readFileSync(filePath, 'utf8');
         // Remove all newline characters
-        return data.replace(/\r?\n/g, '');
+        return readFileSync(filePath, 'utf8').replace(/\r?\n/g, '');
     }
     catch (error) {
         logger.error(error);
@@ -24,7 +26,6 @@
     DeviceSpecialization["Pillow"] = "pillow";
     DeviceSpecialization["Unknown"] = "unknown";
 })(DeviceSpecialization || (DeviceSpecialization = {}));
-const SPECIALIZATION_PATH = '/persistent/deviceinfo/specialization';
 function readSpecialization() {
     try {
         const value = readFileSync(SPECIALIZATION_PATH, 'utf8').trim().toLowerCase();
@@ -39,55 +40,56 @@
     }
     return DeviceSpecialization.Unknown;
 }
-const FIRMWARE_MAP = {
-    remoteDevMode: {
-        dacLocation: `${process.env.DATA_FOLDER}/dac.sock`,
-    },
-    pod3FirmwareReset: {
-        dacLocation: '/deviceinfo/dac.sock',
-    },
-    pod4FirmwareReset: {
-        dacLocation: '/persistent/deviceinfo/dac.sock',
-    },
-};
+// Reads the environment only. Files and folders are touched later, by ensureDataFolders() or on first access of a getter.
 class Config {
     static instance;
     dbFolder;
     lowDbFolder;
     remoteDevMode;
-    initBase;
-    specialization;
-    dacSockPath;
+    baseConfigPath;
+    resolvedDacSockPath;
+    resolvedSpecialization;
     constructor() {
         if (!process.env.DATA_FOLDER || !process.env.ENV) {
             throw new Error('Missing DATA_FOLDER || ENV in env');
         }
         this.remoteDevMode = process.env.ENV === 'local';
-        this.initBase = existsSync(BASE_CONFIG_PATH);
-        this.specialization = readSpecialization();
-        this.dacSockPath = this.detectSockPath();
-        this.dbFolder = process.env.DATA_FOLDER;
-        this.lowDbFolder = `${this.dbFolder}lowdb/`;
-        // Ensure directories exist
+        this.baseConfigPath = process.env.BASE_CONFIG_PATH?.trim() || BASE_CONFIG_PATH_DEFAULT;
+        this.dbFolder = getDataFolder();
+        this.lowDbFolder = path.join(this.dbFolder, 'lowdb');
+    }
+    // Whether the adjustable base configuration file exists.
+    get initBase() {
+        return existsSync(this.baseConfigPath);
+    }
+    get specialization() {
+        this.resolvedSpecialization ??= readSpecialization();
+        return this.resolvedSpecialization;
+    }
+    get dacSockPath() {
+        this.resolvedDacSockPath ??= this.detectSockPath();
+        return this.resolvedDacSockPath;
+    }
+    // Lets tests point the socket somewhere else.
+    set dacSockPath(value) {
+        this.resolvedDacSockPath = value;
+    }
+    // Creates the data and lowdb folders. Call once at startup.
+    ensureDataFolders() {
         mkdirSync(this.dbFolder, { recursive: true });
         mkdirSync(this.lowDbFolder, { recursive: true });
     }
     detectSockPath() {
-        const dacSockPath = checkIfDacSockPathConfigured();
-        if (dacSockPath) {
-            logger.debug(`'Custom dac.sock path configured, using ${dacSockPath}`);
-            return dacSockPath;
-        }
-        else if (!this.remoteDevMode) {
-            logger.debug('No dac.sock path configured, defaulting to pod 3 path');
-            return FIRMWARE_MAP.pod3FirmwareReset.dacLocation;
-        }
-        else if (this.remoteDevMode) {
-            return FIRMWARE_MAP.remoteDevMode.dacLocation;
+        const configured = readDacSockPathOverride(this.dbFolder);
+        if (configured) {
+            logger.debug(`'Custom dac.sock path configured, using ${configured}`);
+            return configured;
         }
-        else {
-            throw new Error('Error - Did not detect device firmware');
+        if (this.remoteDevMode) {
+            return path.join(this.dbFolder, 'dac.sock');
         }
+        logger.debug('No dac.sock path configured, defaulting to pod 3 path');
+        return POD3_DAC_SOCK_PATH;
     }
     static getInstance() {
         if (!Config.instance) {
--- a/free-sleep/server/dist/db/schedules.js
+++ b/free-sleep/server/dist/db/schedules.js
@@ -2,6 +2,7 @@
 import _ from 'lodash';
 import { Low } from 'lowdb';
 import { JSONFile } from 'lowdb/node';
+import path from 'path';
 import config from '../config.js';
 const defaultDailySchedule = {
     temperatures: {},
@@ -33,7 +34,7 @@
     left: _.cloneDeep(defaultSideSchedule),
     right: _.cloneDeep(defaultSideSchedule),
 };
-const file = new JSONFile(`${config.lowDbFolder}schedulesDB.json`);
+const file = new JSONFile(path.join(config.lowDbFolder, 'schedulesDB.json'));
 // Starts with defaults so reads before initSchedulesDB() still see a valid shape.
 const schedulesDB = new Low(file, defaultData);
 let isSchedulesDBInitialized = false;
--- a/free-sleep/server/dist/db/services.js
+++ b/free-sleep/server/dist/db/services.js
@@ -2,6 +2,7 @@
 import _ from 'lodash';
 import { Low } from 'lowdb';
 import { JSONFile } from 'lowdb/node';
+import path from 'path';
 import config from '../config.js';
 export const defaultServicesData = {
     biometrics: {
@@ -52,7 +53,7 @@
         }
     }
 };
-const file = new JSONFile(`${config.lowDbFolder}servicesDB.json`);
+const file = new JSONFile(path.join(config.lowDbFolder, 'servicesDB.json'));
 // Starts with defaults so reads before initServicesDB() still see a valid shape.
 const servicesDB = new Low(file, defaultServicesData);
 let isServicesDBInitialized = false;
--- a/free-sleep/server/dist/db/settings.js
+++ b/free-sleep/server/dist/db/settings.js
@@ -2,6 +2,7 @@
 import _ from 'lodash';
 import { Low } from 'lowdb';
 import { JSONFile } from 'lowdb/node';
+import path from 'path';
 import config from '../config.js';
 const defaultSideSettings = {
     name: 'Side',
@@ -54,7 +55,7 @@
         time: '14:00',
     },
 };
-const file = new JSONFile(`${config.lowDbFolder}settingsDB.json`);
+const file = new JSONFile(path.join(config.lowDbFolder, 'settingsDB.json'));
 // Starts with defaults so reads before initSettingsDB() still see a valid shape.
 const settingsDB = new Low(file, defaultData);
 let isSettingsDBInitialized = false;
--- a/free-sleep/server/dist/jobs/executePython.js
+++ b/free-sleep/server/dist/jobs/executePython.js
@@ -1,5 +1,5 @@
 import logger from '../logger.js';
-import { exec } from 'child_process';
+import { execFile } from 'child_process';
 import fs from 'fs';
 const { promises: fsPromises } = fs;
 export const executePythonScript = async ({ script, args = [] }) => {
@@ -11,9 +11,10 @@
         logger.debug(`Not executing python script, ${pythonExecutable} does not exist!`);
         return;
     }
-    const command = `${pythonExecutable} -B ${script} ${args.join(' ')}`;
-    logger.info(`Executing: ${command}`);
-    exec(command, { env: { ...process.env } }, (error, stdout, stderr) => {
+    // Pass arguments as an argv array so no shell parses them.
+    const argv = ['-B', script, ...args];
+    logger.info(`Executing: ${pythonExecutable} ${argv.join(' ')}`);
+    execFile(pythonExecutable, argv, { env: { ...process.env } }, (error, stdout, stderr) => {
         if (error) {
             logger.error(`Execution error: ${error.message}`);
             return;
--- a/free-sleep/server/dist/jobs/reboot.js
+++ b/free-sleep/server/dist/jobs/reboot.js
@@ -7,9 +7,9 @@
             logger.error(`Error: ${error.message}`);
             return;
         }
+        // A warning on stderr does not mean the reboot failed.
         if (stderr) {
-            logger.error(`Stderr: ${stderr}`);
-            return;
+            logger.warn(`Stderr: ${stderr}`);
         }
         logger.debug(`Stdout: ${stdout}`);
     });
--- a/free-sleep/server/dist/logger.js
+++ b/free-sleep/server/dist/logger.js
@@ -3,9 +3,23 @@
 import winston from 'winston';
 import moment from 'moment-timezone';
 import { format as utilFormat } from 'node:util';
+import { fileURLToPath } from 'node:url';
+import { getLogDir } from './paths.js';
 const LOG_LEVELS = ['debug', 'info', 'warn', 'error'];
 const DEFAULT_LOG_LEVEL = 'warn';
-const DEFAULT_LOG_TIMEZONE = 'America/Chicago';
+// Fallback zone when LOG_TIMEZONE_DEFAULT is unset or empty.
+const FALLBACK_LOG_TIMEZONE = 'UTC';
+// Reads LOG_TIMEZONE_DEFAULT. Falls back to UTC when unset or empty.
+function resolveDefaultLogTimeZone() {
+    const requested = (process.env.LOG_TIMEZONE_DEFAULT || '').trim();
+    if (!requested)
+        return FALLBACK_LOG_TIMEZONE;
+    if (moment.tz.zone(requested))
+        return requested;
+    console.warn(`Unknown LOG_TIMEZONE_DEFAULT '${requested}', using '${FALLBACK_LOG_TIMEZONE}'.`);
+    return FALLBACK_LOG_TIMEZONE;
+}
+const DEFAULT_LOG_TIMEZONE = resolveDefaultLogTimeZone();
 const isLogLevel = (value) => LOG_LEVELS.includes(value);
 // Reads LOG_LEVEL (debug, info, warn, error). Falls back to the default when it is unset or not a known level.
 function resolveLogLevel() {
@@ -17,7 +31,7 @@
     console.warn(`Unknown LOG_LEVEL '${process.env.LOG_LEVEL}', using '${DEFAULT_LOG_LEVEL}'. Valid levels: ${LOG_LEVELS.join(', ')}`);
     return DEFAULT_LOG_LEVEL;
 }
-// Reads LOG_TIMEZONE (an IANA name such as America/Chicago). Falls back to the default when it is unset or unknown.
+// Reads LOG_TIMEZONE (an IANA name such as America/Chicago). Falls back to LOG_TIMEZONE_DEFAULT, then UTC, when it is unset or unknown.
 function resolveLogTimeZone() {
     const requested = (process.env.LOG_TIMEZONE || '').trim();
     if (!requested)
@@ -30,8 +44,7 @@
 const LOG_TIMEZONE = resolveLogTimeZone();
 // Adds a file transport under <DATA_FOLDER>/logs when that folder is writable. Otherwise logs go to the console only.
 function createFileTransports() {
-    const dataFolder = process.env.DATA_FOLDER || '/persistent/free-sleep-data/';
-    const logDir = path.join(dataFolder, 'logs');
+    const logDir = getLogDir();
     const logFile = path.join(logDir, 'free-sleep.log');
     try {
         fs.mkdirSync(logDir, { recursive: true });
@@ -50,7 +63,7 @@
             : typeof error === 'string'
                 ? error
                 : 'Unknown error';
-        console.warn(`Logger cannot write to ${logDir}, and '${process.env.DATA_FOLDER}' file logging disabled: ${errorMessage}`);
+        console.warn(`Logger cannot write to ${logDir}, file logging disabled: ${errorMessage}`);
         return [];
     }
 }
@@ -72,17 +85,29 @@
         ...createFileTransports(),
     ],
 });
+const SELF_FILE = fileURLToPath(import.meta.url);
+// Parses one stack line, such as "at fn (/path/file.ts:12:3)" or "at /path/file.ts:12:3".
+export function parseFrameLocation(frame) {
+    const match = frame.trim().replace(/^at\s+/, '').match(/(?:\(|^)([^()]+?):(\d+):\d+\)?$/);
+    if (!match)
+        return undefined;
+    return { file: match[1].replace(/^file:\/\//, ''), line: match[2] };
+}
+// Returns the first stack frame that is not this module. Does not assume a fixed depth, so wrapper changes do not break it.
+export function findCallerFrame(stack, selfFile = SELF_FILE) {
+    for (const frame of stack.split('\n').slice(1)) {
+        const location = parseFrameLocation(frame);
+        if (location && location.file !== selfFile)
+            return location;
+    }
+    return undefined;
+}
 function getCaller() {
-    const stack = new Error().stack?.split('\n') || [];
-    const caller = stack[3] || '';
-    const match = caller.match(/\((.+):(\d+):(\d+)\)/);
-    if (!match) {
+    const frame = findCallerFrame(new Error().stack ?? '');
+    if (!frame) {
         return { file: 'unknown', line: '?' };
     }
-    return {
-        file: path.relative(process.cwd(), match[1]),
-        line: match[2],
-    };
+    return { file: path.relative(process.cwd(), frame.file), line: frame.line };
 }
 // Renders a non-string log message as readable text.
 function describe(value) {
@@ -101,19 +126,10 @@
     // Adds the caller's file and line, and formats %s/%d placeholders before delegating to winston.
     logger[level] = ((message, ...args) => {
         const caller = getCaller();
-        const extra = args.map(arg => {
-            if (arg instanceof Error) {
-                return arg.stack || arg.message;
-            }
-            if (typeof arg === 'object' && arg !== null) {
-                return JSON.stringify(arg);
-            }
-            return String(arg);
-        }).join(' ');
         // Non-string messages (Errors, plain objects) would otherwise print as "[object Object]".
         const text = typeof message === 'string' ? message : describe(message);
-        // Support %s, %d, etc.
-        const finalMessage = extra ? utilFormat(text, ...args) : text;
+        // With extra arguments, format them in (%s, %d, and trailing values). Otherwise log the text as is.
+        const finalMessage = args.length > 0 ? utilFormat(text, ...args) : text;
         original[level](finalMessage, caller);
     });
 });
--- a/free-sleep/server/dist/paths.js
+++ b/free-sleep/server/dist/paths.js
@@ -0,0 +1,11 @@
+import path from 'path';
+// Device default for DATA_FOLDER. Only used when the environment does not set it.
+export const DEFAULT_DATA_FOLDER = '/persistent/free-sleep-data/';
+// The data folder from DATA_FOLDER, or the device default.
+export function getDataFolder() {
+    return process.env.DATA_FOLDER?.trim() || DEFAULT_DATA_FOLDER;
+}
+// Log files are written under <data folder>/logs.
+export function getLogDir() {
+    return path.join(getDataFolder(), 'logs');
+}
--- a/free-sleep/server/dist/routes/execute/execute.js
+++ b/free-sleep/server/dist/routes/execute/execute.js
@@ -2,6 +2,9 @@
 import { executeFunction } from '../../8sleep/deviceApi.js';
 import { FRANKEN_COMMANDS } from '../../8sleep/frankenServer.js';
 const router = express.Router();
+// Accepted argument forms: a signed decimal integer, a hex string (CBOR payloads), or 'empty'.
+const ARG_PATTERN = /^(-?\d+|[0-9a-fA-F]+|empty)$/;
+const MAX_ARG_LENGTH = 4096;
 router.post('/execute', async (req, res) => {
     const { command, arg } = req.body;
     // Basic validation
@@ -9,6 +12,10 @@
         res.status(400).send('Invalid command');
         return;
     }
+    if (arg !== undefined && (typeof arg !== 'string' || arg.length > MAX_ARG_LENGTH || !ARG_PATTERN.test(arg))) {
+        res.status(400).send('Invalid arg');
+        return;
+    }
     // Execute the 8sleep command
     await executeFunction(command, arg || 'empty');
     // Respond with success
--- a/free-sleep/server/dist/routes/logs/logs.js
+++ b/free-sleep/server/dist/routes/logs/logs.js
@@ -1,15 +1,39 @@
 import express from 'express';
 import path from 'path';
 import fs from 'fs';
-import readline from 'readline';
 import logger from '../../logger.js';
+import { getLogDir } from '../../paths.js';
 const router = express.Router();
-const LOGS_DIRS = ['/persistent/free-sleep-data/logs', '/var/log'];
+// LOG_DIRS (colon-separated) overrides the default directories. Read per request, so tests can set it after import.
+function getLogDirs() {
+    const override = process.env.LOG_DIRS?.split(path.delimiter).filter(Boolean);
+    return override ?? [getLogDir(), '/var/log'];
+}
+// A bare file name only: no path separators, no leading dots, must end in .log.
+const LOG_FILENAME_PATTERN = /^[A-Za-z0-9_][A-Za-z0-9._-]*\.log$/;
+const TAIL_LINES = 1000;
+const POLL_INTERVAL_MS = 1000;
+const NEWLINE = 0x0a;
 const { promises: fsPromises } = fs;
+// Reads bytes [start, end) from a file.
+async function readBytes(file, start, end) {
+    const length = end - start;
+    if (length <= 0)
+        return Buffer.alloc(0);
+    const handle = await fsPromises.open(file, 'r');
+    try {
+        const buffer = Buffer.alloc(length);
+        const { bytesRead } = await handle.read(buffer, 0, length, start);
+        return buffer.subarray(0, bytesRead);
+    }
+    finally {
+        await handle.close();
+    }
+}
 // Endpoint to list all log files as clickable links
 router.get('/', async (req, res) => {
     try {
-        const logFilesPerDir = await Promise.all(LOGS_DIRS.map(async (dir) => {
+        const logFilesPerDir = await Promise.all(getLogDirs().map(async (dir) => {
             try {
                 await fsPromises.access(dir, fs.constants.R_OK);
             }
@@ -53,51 +77,78 @@
         res.status(500).json({ message: 'Unable to list log files' });
     }
 });
+// Streams the last TAIL_LINES lines, then only the lines appended afterwards.
 router.get('/:filename', async (req, res) => {
     res.setHeader('Content-Type', 'text/event-stream');
     res.setHeader('Cache-Control', 'no-cache');
     res.setHeader('Connection', 'keep-alive');
     const filename = req.params.filename;
+    // Reject anything that is not a plain log file name, so the value cannot escape the log directories.
     let logFilePath = null;
-    for (const dir of LOGS_DIRS) {
-        const fullPath = path.join(dir, filename);
-        try {
-            await fsPromises.access(fullPath, fs.constants.R_OK);
-            logFilePath = fullPath;
-            break;
-        }
-        catch {
-            continue;
+    if (LOG_FILENAME_PATTERN.test(filename)) {
+        for (const dir of getLogDirs()) {
+            const fullPath = path.join(dir, filename);
+            try {
+                await fsPromises.access(fullPath, fs.constants.R_OK);
+                logFilePath = fullPath;
+                break;
+            }
+            catch { /* empty */
+            }
         }
     }
     if (!logFilePath) {
         res.write(`data: ${JSON.stringify({ message: 'Log file not found' })}\n\n`);
         return res.end();
     }
-    let logBuffer = [];
-    const fileStream = fs.createReadStream(logFilePath, { encoding: 'utf8' });
-    const rl = readline.createInterface({ input: fileStream });
-    for await (const line of rl) {
-        logBuffer.push(line);
-        if (logBuffer.length > 1000)
-            logBuffer.shift(); // Keep last 1000 lines
-    }
-    res.write(`data: ${JSON.stringify({ message: logBuffer.join('\n') })}\n\n`);
-    // @ts-ignore
-    const logStream = fs.watch(logFilePath, { interval: 1000 }, async () => {
-        const newFileStream = fs.createReadStream(logFilePath, { encoding: 'utf8' });
-        const newRl = readline.createInterface({ input: newFileStream });
-        const newLogs = [];
-        for await (const line of newRl)
-            newLogs.push(line);
-        if (newLogs.length > logBuffer.length) {
-            const newEntries = newLogs.slice(-1000);
-            logBuffer = newEntries;
-            res.write(`data: ${JSON.stringify({ message: newEntries.join('\n') })}\n\n`);
+    const file = logFilePath;
+    const sendMessage = (lines) => {
+        res.write(`data: ${JSON.stringify({ message: lines.join('\n') })}\n\n`);
+    };
+    // Initial snapshot: the last complete lines in the file. `offset` is the byte position after the last newline sent.
+    const initialStat = await fsPromises.stat(file);
+    const initialData = await readBytes(file, 0, initialStat.size);
+    const lastNewline = initialData.lastIndexOf(NEWLINE);
+    const initialLines = lastNewline === -1
+        ? []
+        : initialData.subarray(0, lastNewline).toString('utf8').split('\n');
+    sendMessage(initialLines.slice(-TAIL_LINES));
+    let offset = lastNewline + 1;
+    let inode = initialStat.ino;
+    let reading = false;
+    // Sends only the bytes appended since the last update. Rotation (new inode) or truncation (smaller file) restarts from the top.
+    const pumpAppendedLines = async () => {
+        if (reading)
+            return;
+        reading = true;
+        try {
+            const stat = await fsPromises.stat(file);
+            if (stat.ino !== inode || stat.size < offset) {
+                inode = stat.ino;
+                offset = 0;
+            }
+            const chunk = await readBytes(file, offset, stat.size);
+            const newline = chunk.lastIndexOf(NEWLINE);
+            if (newline === -1)
+                return; // Wait for a complete line before sending anything.
+            offset += newline + 1;
+            sendMessage(chunk.subarray(0, newline).toString('utf8').split('\n'));
         }
-    });
+        catch (error) {
+            // The file can be missing for a moment during rotation; the next poll retries.
+            logger.debug(`Log stream skipped an update for ${file}: ${error}`);
+        }
+        finally {
+            reading = false;
+        }
+    };
+    const onChange = () => {
+        void pumpAppendedLines();
+    };
+    // watchFile polls at the given interval, and unlike fs.watch it keeps working across rename-based rotation.
+    fs.watchFile(file, { interval: POLL_INTERVAL_MS }, onChange);
     req.on('close', () => {
-        logStream.close();
+        fs.unwatchFile(file, onChange);
         res.end();
     });
 });
--- a/free-sleep/server/dist/routes/metrics/movement.js
+++ b/free-sleep/server/dist/routes/metrics/movement.js
@@ -5,19 +5,14 @@
 const router = express.Router();
 router.get('/movement', async (req, res) => {
     const { startTime, endTime, side } = req.query;
-    const query = {
-        timestamp: {},
-    };
+    const timestamp = {};
+    const query = { timestamp };
     if (side)
         query.side = side;
-    if (startTime) {
-        // @ts-expect-error
-        query.timestamp.gte = moment(startTime).unix();
-    }
-    if (endTime) {
-        // @ts-expect-error
-        query.timestamp.lte = moment(endTime).unix();
-    }
+    if (startTime)
+        timestamp.gte = moment(startTime).unix();
+    if (endTime)
+        timestamp.lte = moment(endTime).unix();
     const movementRecords = await prisma.movement.findMany({
         where: query,
         orderBy: { timestamp: 'asc' },
--- a/free-sleep/server/dist/routes/metrics/sleep.js
+++ b/free-sleep/server/dist/routes/metrics/sleep.js
@@ -48,31 +48,30 @@
     if (!parsedData.success) {
         return res.status(400).json({ error: 'Invalid request body', details: parsedData.error.format() });
     }
-    // Convert entered_bed_at and exited_bed_at to epoch timestamps
-    const updatedRecord = { ...parsedData.data };
-    if (updatedRecord.entered_bed_at) {
-        // @ts-expect-error
-        updatedRecord.entered_bed_at = Math.floor(new Date(updatedRecord.entered_bed_at).getTime() / 1000);
-    }
-    if (updatedRecord.left_bed_at) {
-        // @ts-expect-error
-        updatedRecord.left_bed_at = Math.floor(new Date(updatedRecord.left_bed_at).getTime() / 1000);
-    }
+    // Convert entered_bed_at and left_bed_at from ISO strings to epoch seconds
+    const toEpochSeconds = (iso) => Math.floor(new Date(iso).getTime() / 1000);
+    const { entered_bed_at: enteredIso, left_bed_at: leftIso, present_intervals: presentIntervals, not_present_intervals: notPresentIntervals, ...fields } = parsedData.data;
+    const enteredAt = enteredIso ? toEpochSeconds(enteredIso) : undefined;
+    const leftAt = leftIso ? toEpochSeconds(leftIso) : undefined;
+    // Intervals are stored as a JSON string of [start, end] epoch-second pairs.
+    const toStoredIntervals = (intervals) => JSON.stringify(intervals.map(([start, end]) => [toEpochSeconds(start), toEpochSeconds(end)]));
+    const updatedRecord = {
+        ...fields,
+        ...(enteredAt !== undefined && { entered_bed_at: enteredAt }),
+        ...(leftAt !== undefined && { left_bed_at: leftAt }),
+        ...(presentIntervals && { present_intervals: toStoredIntervals(presentIntervals) }),
+        ...(notPresentIntervals && { not_present_intervals: toStoredIntervals(notPresentIntervals) }),
+    };
     // Need to recalculate the number of times someone left the bed during the new sleep interval
-    if (updatedRecord.entered_bed_at && updatedRecord.left_bed_at) {
-        // @ts-expect-error
-        updatedRecord.sleep_period_seconds = updatedRecord.left_bed_at - updatedRecord.entered_bed_at;
+    if (enteredAt !== undefined && leftAt !== undefined) {
+        updatedRecord.sleep_period_seconds = leftAt - enteredAt;
         updatedRecord.times_exited_bed = loadedExistingRecord.not_present_intervals.filter(([start, end]) => {
-            const startTime = Math.floor(new Date(start).getTime() / 1000);
-            const endTime = Math.floor(new Date(end).getTime() / 1000);
-            // @ts-ignore
-            return startTime >= updatedRecord.entered_bed_at && endTime <= updatedRecord.left_bed_at;
+            return toEpochSeconds(start) >= enteredAt && toEpochSeconds(end) <= leftAt;
         }).length;
     }
     // Update the record in the database
     const dbUpdatedRecord = await prisma.sleep_records.update({
         where: { id: parsedId },
-        // @ts-ignore
         data: updatedRecord,
     });
     // Load and return the updated record
--- a/free-sleep/server/dist/server.js
+++ b/free-sleep/server/dist/server.js
@@ -20,6 +20,8 @@
 const app = express();
 let server;
 let frankenMonitor;
+let wifiSignalTimer;
+let shuttingDown = false;
 async function disconnectPrisma() {
     try {
         logger.debug('Flushing SQLite');
@@ -43,21 +45,29 @@
         logger.error(message);
     }
 }
-// Graceful Shutdown Function
-async function gracefulShutdown(signal) {
+// Graceful Shutdown Function. exitCode is 0 for a requested stop and 1 for a crash.
+async function gracefulShutdown(signal, exitCode = 0) {
+    if (shuttingDown) {
+        logger.debug(`Received ${signal} while already shutting down; ignoring.`);
+        return;
+    }
+    shuttingDown = true;
     logger.debug(`\nReceived ${signal}. Initiating graceful shutdown...`);
-    let finishedExiting = false;
-    // Force shutdown after 10 seconds
-    setTimeout(() => {
-        if (finishedExiting)
-            return;
-        const error = new Error('Could not close connections in time. Forcing shutdown.');
-        logger.error('Forced shutdown:', error);
+    // Force exit if the steps below hang. unref() stops this timer from keeping the process alive by itself.
+    const forceExitTimer = setTimeout(() => {
+        logger.error('Forced shutdown: could not close connections in time.');
         process.exit(1);
     }, 15_000);
-    logger.debug('Stopping node-schedule');
-    await schedule.gracefulShutdown();
-    await stopJobScheduler();
+    forceExitTimer.unref();
+    clearInterval(wifiSignalTimer);
+    try {
+        logger.debug('Stopping node-schedule');
+        await schedule.gracefulShutdown();
+        await stopJobScheduler();
+    }
+    catch (err) {
+        logger.error(`Error stopping schedulers: ${err}`);
+    }
     await disconnectPrisma();
     try {
         if (server) {
@@ -75,10 +85,22 @@
     catch (err) {
         logger.error(`Error during shutdown: ${err}`);
     }
-    finishedExiting = true;
+    clearTimeout(forceExitTimer);
     logger.debug('Exiting now...');
-    process.exit(0);
+    process.exit(exitCode);
 }
+// Registered at module load, so the handlers also cover startup failures.
+process.on('SIGTERM', () => void gracefulShutdown('SIGTERM'));
+process.on('SIGINT', () => void gracefulShutdown('SIGINT'));
+process.on('uncaughtException', (err) => {
+    console.error('Uncaught Exception:', err);
+    logger.error(err);
+    void gracefulShutdown('uncaughtException', 1);
+});
+process.on('unhandledRejection', (reason, promise) => {
+    logger.error(`Unhandled Rejection at: ${promise}, reason: ${reason}`);
+    void gracefulShutdown('unhandledRejection', 1);
+});
 // Initialize Franken on server startup
 async function initFranken() {
     logger.info('Initializing Franken on startup...');
@@ -97,6 +119,8 @@
 };
 // Main startup function
 async function startServer() {
+    // Data and lowdb folders must exist before any DB file is read or written
+    config.ensureDataFolders();
     // In-memory state must be ready before routes and jobs can read it
     await initMemoryDB();
     // Settings must be loaded before routes and jobs read them
@@ -128,20 +152,7 @@
         });
     }
     void loadWifiSignalStrength();
-    setInterval(loadWifiSignalStrength, 10_000);
-    // Register signal handlers for graceful shutdown
-    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
-    process.on('SIGINT', () => gracefulShutdown('SIGINT'));
-    // Handle uncaught exceptions and rejections
-    process.on('uncaughtException', async (err) => {
-        console.error('Uncaught Exception:', err);
-        logger.error(err);
-        await gracefulShutdown('uncaughtException');
-    });
-    process.on('unhandledRejection', async (reason, promise) => {
-        logger.error(`Unhandled Rejection at: ${promise}, reason: ${reason}`);
-        await gracefulShutdown('unhandledRejection');
-    });
+    wifiSignalTimer = setInterval(() => void loadWifiSignalStrength(), 10_000);
 }
 // Actually start the server
 startServer().catch((err) => {
--- a/free-sleep/server/dist/setup/middleware.js
+++ b/free-sleep/server/dist/setup/middleware.js
@@ -17,11 +17,29 @@
     }
     return 'localhost'; // Default to localhost if LAN IP isn't found
 }
+// Loopback and private IPv4 ranges the app is served from. Each address is matched in full, not by prefix.
+const PRIVATE_IPV4_PATTERNS = [
+    /^127\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
+    /^192\.168\.\d{1,3}\.\d{1,3}$/,
+    /^172\.16\.\d{1,3}\.\d{1,3}$/,
+    /^10\.0\.\d{1,3}\.\d{1,3}$/,
+];
+function parseUrl(value) {
+    try {
+        return new URL(value);
+    }
+    catch {
+        return undefined;
+    }
+}
 /**
  * Check if the request origin is allowed, i.e., from localhost or LAN IP, or
  * matches the `ALLOWED_ORIGIN` environment variable. The function also allows
  * requests with no origin (e.g., `curl`).
  *
+ * The origin is parsed and compared by hostname, so look-alike hosts such as
+ * `http://localhost.example.com` or `http://192.168.1.1.example.com` are rejected.
+ *
  * If `ALLOWED_ORIGIN` is set to a wildcard (`*`), all origins are allowed.
  *
  * @param origin - The origin to check.
@@ -34,12 +52,22 @@
     if (ALLOWED_ORIGIN === '*') {
         return true;
     }
-    return !!(origin.startsWith(`http://${getLocalIp()}:`) ||
-        origin.startsWith('http://localhost') ||
-        origin.startsWith('http://192.168.') ||
-        origin.startsWith('http://172.16.') ||
-        origin.startsWith('http://10.0.') ||
-        (ALLOWED_ORIGIN && origin.startsWith(ALLOWED_ORIGIN)));
+    const parsedOrigin = parseUrl(origin);
+    if (!parsedOrigin) {
+        return false;
+    }
+    if (ALLOWED_ORIGIN && parseUrl(ALLOWED_ORIGIN)?.origin === parsedOrigin.origin) {
+        return true;
+    }
+    if (parsedOrigin.protocol !== 'http:') {
+        return false;
+    }
+    const host = parsedOrigin.hostname;
+    // URL.hostname keeps the brackets on IPv6 literals.
+    if (host === 'localhost' || host === '[::1]' || host === getLocalIp()) {
+        return true;
+    }
+    return PRIVATE_IPV4_PATTERNS.some(pattern => pattern.test(host));
 }
 export default function (app) {
     app.use((req, res, next) => {
@@ -51,16 +79,18 @@
         });
         next();
     });
-    app.use(express.json());
+    // CORS runs before the body parser, so rejected requests never get their bodies parsed.
     // Allow local development
     app.use(cors({
         origin: (origin, callback) => {
             if (isAllowedOrigin(origin)) {
                 return callback(null, true);
             }
-            return callback(new Error('Not allowed by CORS'));
+            // 403 instead of the default 500. The central error handler uses err.status.
+            return callback(Object.assign(new Error('Not allowed by CORS'), { status: 403 }));
         }
     }));
+    app.use(express.json());
     // Logging
     app.use((req, res, next) => {
         const clientIp = req.headers['x-forwarded-for'] || req.ip;
--- a/free-sleep/server/dist/setup/routes.js
+++ b/free-sleep/server/dist/setup/routes.js
@@ -16,6 +16,7 @@
 import logs from '../routes/logs/logs.js';
 import serverStatus from '../routes/serverStatus/serverStatus.js';
 import logger from '../logger.js';
+import config from '../config.js';
 const __filename = fileURLToPath(import.meta.url);
 const __dirname = path.dirname(__filename);
 export default function registerRoutes(app) {
@@ -47,10 +48,10 @@
     // --- Central error handler (must be AFTER routes and special-case handlers)
     // eslint-disable-next-line @typescript-eslint/no-unused-vars
     app.use((err, _req, res, _next) => {
-        const isProd = process.env.NODE_ENV === 'production';
         const status = Number(err?.status) || 500;
         const body = { error: { message: err?.message || 'Internal Server Error' } };
-        if (!isProd)
+        // Stack traces are returned only when explicitly in development. Unset NODE_ENV must not expose them.
+        if (process.env.NODE_ENV === 'development' || config.remoteDevMode)
             body.error.stack = err?.stack;
         logger.error(JSON.stringify(body));
         res.status(status).json(body);
--- a/free-sleep/server/public/index.js
+++ b/free-sleep/server/public/index.js
@@ -72350,6 +72350,42 @@
     ] });
 }
 //#endregion
+//#region src/components/BuildInfo.tsx
+var formatCommitDate = (isoDate) => {
+    const date = new Date(isoDate);
+    if (Number.isNaN(date.getTime())) return isoDate;
+    return date.toLocaleString(void 0, {
+        year: "numeric",
+        month: "short",
+        day: "numeric",
+        hour: "numeric",
+        minute: "2-digit",
+        timeZoneName: "short"
+    });
+};
+function BuildInfo() {
+    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
+        component: "footer",
+        sx: {
+            px: 2.5,
+            py: 2,
+            textAlign: "center"
+        },
+        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Typography, {
+            variant: "caption",
+            color: "text.secondary",
+            component: "p",
+            title: "034787d0c7ae7ee9e40028b803f70a045a3179b5",
+            children: [
+                "Commit ",
+                "034787d0c7ae7ee9e40028b803f70a045a3179b5".slice(0, 7),
+                " · ",
+                formatCommitDate("2026-12-24T01:04:18-06:00")
+            ]
+        })
+    });
+}
+//#endregion
 //#region src/components/Layout.tsx
 function Layout() {
     return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
@@ -72358,7 +72394,7 @@
             minHeight: "100dvh",
             bgcolor: "background.default"
         },
-        children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
+        children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navbar, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Box, {
             component: "main",
             sx: {
                 ml: { md: "224px" },
@@ -72369,7 +72405,7 @@
                     md: 5
                 }
             },
-            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
+            children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuildInfo, {})]
         })]
     });
 }
PATCH

# Or alternatively for file-based patching
# Apply
patch -p1 < deploy.diff

# Dry run first (no files changed)
patch -p1 --dry-run < deploy.diff

# Apply
patch -p1 < deploy.diff
```

README.md and deploy.diff files are excluded from the diff.

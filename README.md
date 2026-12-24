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
--- a/free-sleep/scripts/install.sh
+++ b/free-sleep/scripts/install.sh
@@ -10,6 +10,57 @@
 SERVER_DIR="$REPO_DIR/server"
 USERNAME="dac"
 
+# --------------------------------------------------------------------------------
+# Argument parsing (runs before anything is stopped or changed)
+usage() {
+  cat <<EOF
+Usage: $(basename "$0") [-h] [--repo-url URL]
+
+Install or reinstall free-sleep.
+
+Options:
+  -h, --help        Show this help message and exit
+  --repo-url URL    Download the free-sleep archive from URL
+                    (default: $REPO_URL)
+EOF
+}
+
+while [ $# -gt 0 ]; do
+  case "$1" in
+    -h|--help)
+      usage
+      exit 0
+      ;;
+    --repo-url)
+      if [ $# -lt 2 ] || [ -z "$2" ]; then
+        echo "Error: --repo-url requires a URL." >&2
+        usage >&2
+        exit 1
+      fi
+      REPO_URL="$2"
+      shift 2
+      ;;
+    --repo-url=*)
+      REPO_URL="${1#--repo-url=}"
+      if [ -z "$REPO_URL" ]; then
+        echo "Error: --repo-url requires a URL." >&2
+        usage >&2
+        exit 1
+      fi
+      shift
+      ;;
+    --)
+      shift
+      break
+      ;;
+    *)
+      echo "Error: unknown option: $1" >&2
+      usage >&2
+      exit 1
+      ;;
+  esac
+done
+
 # Stop both services before replacing code or touching the database. Restore them on failure too.
 services_to_restore=""
 restore_services() {
@@ -32,16 +83,31 @@
 
 echo ""
 echo "Unzipping the repository..."
-unzip -o -q "$ZIP_FILE"
+# Extract into a fresh temp directory so the archive's top-level directory name can be
+# found without parsing the zip listing (device unzip is BusyBox, which lacks -Z).
+STAGING_DIR="$(mktemp -d)"
+unzip -o -q "$ZIP_FILE" -d "$STAGING_DIR"
+STAGED_ENTRIES="$(ls -A "$STAGING_DIR")"
+if [ -z "$STAGED_ENTRIES" ] || [ "$(printf '%s\n' "$STAGED_ENTRIES" | wc -l)" -ne 1 ]; then
+  echo "Error: expected exactly one top-level directory in $ZIP_FILE." >&2
+  rm -rf "$STAGING_DIR"
+  exit 1
+fi
+STAGED_REPO_DIR="$STAGING_DIR/$STAGED_ENTRIES"
 echo "Removing the zip file..."
 rm -f "$ZIP_FILE"
 
-# Clean up existing directory and move new code into place
+# Move any existing install aside instead of deleting it, so its node_modules and
+# package-lock.json can be reused below. It is removed only after the install succeeds.
 echo "Setting up the installation directory..."
-rm -rf "$REPO_DIR"
-mv free-sleep-deploy "$REPO_DIR"
-
-
+PREVIOUS_BACKUP_DIR=""
+if [ -e "$REPO_DIR" ]; then
+  PREVIOUS_BACKUP_DIR="$(dirname "$REPO_DIR")/free-sleep-backup-$(date +%Y%m%d-%H%M%S)"
+  echo "Backing up existing installation to $PREVIOUS_BACKUP_DIR..."
+  mv "$REPO_DIR" "$PREVIOUS_BACKUP_DIR"
+fi
+mv "$STAGED_REPO_DIR" "$REPO_DIR"
+rmdir "$STAGING_DIR"
 chown -R "$USERNAME":"$USERNAME" "$REPO_DIR"
 
 # Synchronize installed biometrics before restarting services. Old updaters also
@@ -95,7 +161,19 @@
       echo "No dac.sock path found in $SRC_FILE, skipping write."
     fi
   else
-    echo "File $SRC_FILE not found or not readable, skipping."
+    echo "File $SRC_FILE not found or not readable, checking for a dac.sock socket instead..."
+    socket_found=""
+    for candidate in /deviceinfo/dac.sock /persistent/deviceinfo/dac.sock; do
+      if [ -S "$candidate" ]; then
+        echo "$candidate" > "$DEST_FILE"
+        echo "DAC socket path $candidate saved to $DEST_FILE"
+        socket_found="true"
+        break
+      fi
+    done
+    if [ -z "$socket_found" ]; then
+      echo "No dac.sock socket found at /deviceinfo/dac.sock or /persistent/deviceinfo/dac.sock, skipping write."
+    fi
   fi
 fi
 
@@ -131,10 +209,11 @@
 # --------------------------------------------------------------------------------
 # Install server dependencies
 
-BACKUP_PATH="/home/dac/free-sleep-backup/server/package-lock.json"
-NEW_PATH="/home/dac/free-sleep/server/package-lock.json"
-NODE_MODULES_BACKUP="/home/dac/free-sleep-backup/server/node_modules"
-NODE_MODULES_NEW="/home/dac/free-sleep/server/node_modules"
+# Empty when there was no previous installation; the -f/-d checks below then fail safely.
+BACKUP_PATH="${PREVIOUS_BACKUP_DIR:+$PREVIOUS_BACKUP_DIR/server/package-lock.json}"
+NEW_PATH="$SERVER_DIR/package-lock.json"
+NODE_MODULES_BACKUP="${PREVIOUS_BACKUP_DIR:+$PREVIOUS_BACKUP_DIR/server/node_modules}"
+NODE_MODULES_NEW="$SERVER_DIR/node_modules"
 
 echo "Reviewing npm dependencies for changes..."
 if [ -f "$BACKUP_PATH" ] && [ -f "$NEW_PATH" ]; then
@@ -145,8 +224,8 @@
   echo "New hash: $NEW_HASH"
 
   if [ "$BACKUP_HASH" != "$NEW_HASH" ]; then
-    echo "package-lock.json changed — running npm install..."
-    sudo -u "$USERNAME" bash -c "cd '$SERVER_DIR' && /home/$USERNAME/.volta/bin/npm install"
+    echo "package-lock.json changed — running npm ci..."
+    sudo -u "$USERNAME" bash -c "cd '$SERVER_DIR' && /home/$USERNAME/.volta/bin/npm ci"
   else
     echo "package-lock.json unchanged — restoring node_modules from backup..."
     if [ -d "$NODE_MODULES_BACKUP" ]; then
@@ -154,40 +233,48 @@
       chown -R "$USERNAME:$USERNAME" "$NODE_MODULES_NEW" || true
       echo "node_modules restored from backup."
     else
-      echo "Backup node_modules not found, running npm install instead..."
-      sudo -u "$USERNAME" bash -c "cd '$SERVER_DIR' && /home/$USERNAME/.volta/bin/npm install"
+      echo "Backup node_modules not found, running npm ci instead..."
+      sudo -u "$USERNAME" bash -c "cd '$SERVER_DIR' && /home/$USERNAME/.volta/bin/npm ci"
     fi
   fi
 else
-  echo "One or both package-lock.json files missing, running npm install..."
-  sudo -u "$USERNAME" bash -c "cd '$SERVER_DIR' && /home/$USERNAME/.volta/bin/npm install"
+  echo "One or both package-lock.json files missing, running npm ci..."
+  sudo -u "$USERNAME" bash -c "cd '$SERVER_DIR' && /home/$USERNAME/.volta/bin/npm ci"
 fi
 echo ""
 
 # --------------------------------------------------------------------------------
-# Run Prisma migrations
-
+# Run Prisma migrations (disabled)
 
-SRC="/persistent/free-sleep-data/free-sleep.db"
-DEST="/persistent/free-sleep-data/free-sleep-copy.db"
-
-if [ -f "$SRC" ]; then
-  echo "Verifying and backing up the database prior to migrations..."
-  python3 "$REPO_DIR/scripts/sqlite_maintenance.py" backup "$SRC" "$DEST" --checkpoint
-else
-  echo "Source database not found, skipping copying database."
-fi
+# SRC="/persistent/free-sleep-data/free-sleep.db"
+# DEST="/persistent/free-sleep-data/free-sleep-copy.db"
+#
+# backup_failed="false"
+# if [ -f "$SRC" ]; then
+#   echo "Verifying and backing up the database prior to migrations..."
+#   # Under set -e a failing python3 would stop the install, so check its status explicitly and keep going
+#   if ! python3 "$REPO_DIR/scripts/sqlite_maintenance.py" backup "$SRC" "$DEST" --checkpoint; then
+#     backup_failed="true"
+#     echo -e "\033[33mWARNING: Database backup failed; continuing without a pre-migration backup. \033[0m"
+#   fi
+# else
+#   echo "Source database not found, skipping copying database."
+# fi
+#
+# migration_failed="false"
+#
+# echo "Running Prisma migrations..."
+# if sudo -u "$USERNAME" bash -c "cd '$SERVER_DIR' && /home/$USERNAME/.volta/bin/npm run migrate deploy"; then
+#   echo "Prisma migrations completed successfully."
+# else
+#   migration_failed="true"
+#   echo -e "\033[33mWARNING: Prisma migrations failed! \033[0m"
+# fi
 
+# Status flags are still read by the summary at the end of the script.
+backup_failed="false"
 migration_failed="false"
 
-echo "Running Prisma migrations..."
-if sudo -u "$USERNAME" bash -c "cd '$SERVER_DIR' && /home/$USERNAME/.volta/bin/npm run migrate deploy"; then
-  echo "Prisma migrations completed successfully."
-else
-  migration_failed="true"
-  echo -e "\033[33mWARNING: Prisma migrations failed! \033[0m"
-fi
-
 
 echo ""
 
@@ -324,6 +411,12 @@
 
 sh /home/dac/free-sleep/scripts/add_shortcuts.sh
 
+# The new installation is complete, so the previous one is no longer needed.
+if [ -n "$PREVIOUS_BACKUP_DIR" ] && [ -d "$PREVIOUS_BACKUP_DIR" ]; then
+  echo "Removing previous installation backup at $PREVIOUS_BACKUP_DIR..."
+  rm -rf "$PREVIOUS_BACKUP_DIR"
+fi
+
 # --------------------------------------------------------------------------------
 # Finish
 echo "This is your dac.sock path (if it doesn't end in dac.sock, contact support):"
@@ -332,6 +425,14 @@
 echo -e "\033[0;32mInstallation complete! The Free Sleep server is running and will start automatically on boot.\033[0m"
 echo -e "\033[0;32mSee logs with: journalctl -u free-sleep --no-pager --output=cat\033[0m"
 
+if [ "$backup_failed" = "true" ]; then
+  echo -e "\033[33mWARNING: The pre-migration database backup failed, so no backup was saved to /persistent/free-sleep-data/free-sleep-copy.db \033[0m"
+fi
+
 if [ "$migration_failed" = "true" ]; then
-  echo -e "\033[33mWARNING: Prisma migrations failed! A backup of your database prior to the migration was saved to /persistent/free-sleep-data/free-sleep-copy.db \033[0m"
+  if [ "$backup_failed" = "true" ]; then
+    echo -e "\033[33mWARNING: Prisma migrations failed! No pre-migration backup is available. \033[0m"
+  else
+    echo -e "\033[33mWARNING: Prisma migrations failed! A backup of your database prior to the migration was saved to /persistent/free-sleep-data/free-sleep-copy.db \033[0m"
+  fi
 fi
--- a/free-sleep/server/dist/8sleep/frankenServer.js
+++ b/free-sleep/server/dist/8sleep/frankenServer.js
@@ -276,10 +276,10 @@
                 throw err;
         }
         this.server = createServer();
-        this.server.on('error', (error) => logger.error({ error, message: 'server error' }));
+        this.server.on('error', (error) => logger.error('server error:', error));
         this.server.on('connection', (socket) => {
             logger.info(`FrankenServer has received a connection from socket path: ${dacSockPath}`);
-            socket.on('error', (error) => logger.error({ error, message: 'Unix socket connection error' }));
+            socket.on('error', (error) => logger.error('Unix socket connection error:', error));
             this.openSockets.add(socket);
             socket.on('close', () => this.openSockets.delete(socket));
             // Once server is connected to the Unix socket, resolve promises waiting for the socket, if any
--- a/free-sleep/server/dist/8sleep/trimixBaseControl.js
+++ b/free-sleep/server/dist/8sleep/trimixBaseControl.js
@@ -1,10 +1,9 @@
 import { readFile } from 'fs/promises';
 import memoryDB from '../db/memoryDB.js';
 import logger from '../logger.js';
+import { BASE_CONFIG_PATH } from '../config.js';
 import { assertBluetoothCtlAvailable, spawnBluetoothCtl } from './bluetoothctlProcess.js';
-// Configuration file path. Overridable via BASE_CONFIG_PATH; falls back to the default when unset or empty.
-const DEFAULT_BASE_CONFIG_PATH = '/persistent/AdjustableBaseConfiguration.json';
-const BASE_CONFIG_PATH = process.env.BASE_CONFIG_PATH?.trim() || DEFAULT_BASE_CONFIG_PATH;
+const INIT_RETRY_DELAY_MS = 30_000; // Delay between base initialization retries.
 // --- Angle-to-Ticks conversion maps from C# source ---
 const torsoAngleMap = new Map([
     [0, 0],
@@ -194,6 +193,7 @@
     _isConfigured = false;
     initializationAttempts = 0;
     maxInitializationAttempts = 3;
+    lastConfigLoadError = null;
     // An optional BleProcess is used instead of spawning bluetoothctl.
     constructor(bleProcess) {
         if (!bleProcess) {
@@ -214,12 +214,14 @@
         if (!configLoaded) {
             this.initializationAttempts++;
             if (this.initializationAttempts <= this.maxInitializationAttempts) {
-                logger.warn(`Failed to load base configuration. Attempt ${this.initializationAttempts}/${this.maxInitializationAttempts}. Retrying in 30s...`);
-                setTimeout(() => this.initialize(), 30000);
+                logger.warn(`Failed to load base configuration from ${BASE_CONFIG_PATH}: ${this.lastConfigLoadError}. ` +
+                    `Attempt ${this.initializationAttempts}/${this.maxInitializationAttempts}. Retrying in ${INIT_RETRY_DELAY_MS / 1000}s...`);
+                setTimeout(() => this.initialize(), INIT_RETRY_DELAY_MS);
                 return;
             }
             else {
-                logger.info('Base configuration file not found after maximum attempts. Base control will be disabled.');
+                logger.warn(`Base configuration could not be loaded from ${BASE_CONFIG_PATH} after maximum attempts ` +
+                    `(last error: ${this.lastConfigLoadError}). Base control will be disabled.`);
                 this._isConfigured = false;
                 this.updateMemoryDBStatus();
                 return;
@@ -235,14 +237,20 @@
     async loadConfiguration() {
         try {
             const configData = await readFile(BASE_CONFIG_PATH, 'utf-8');
-            this.baseConfig = JSON.parse(configData);
-            this.baseAddress = this.baseConfig.Address;
+            const config = JSON.parse(configData);
+            if (typeof config.Address !== 'string' || config.Address === '') {
+                throw new Error('"Address" is missing or not a non-empty string');
+            }
+            this.baseConfig = config;
+            this.baseAddress = config.Address;
             const macForPath = this.baseAddress.replace(/:/g, '_');
             this.notifyCharacteristicPath = `/org/bluez/hci0/dev_${macForPath}/service0008/char0009`;
             this.writeCharacteristicPath = `/org/bluez/hci0/dev_${macForPath}/service0008/char000f`;
+            this.lastConfigLoadError = null;
             return true;
         }
         catch (error) {
+            this.lastConfigLoadError = error instanceof Error ? error.message : String(error);
             return false;
         }
     }
@@ -564,11 +572,9 @@
     return trimixBaseInstance;
 }
 /**
- * Return the running base controller. Throws if initTrimixBase() has not been called.
+ * Return the running base controller, or null if initTrimixBase() has not been called
+ * (for example, when no base is configured).
  */
 export function getTrimixBase() {
-    if (!trimixBaseInstance) {
-        throw new Error('Base control has not been initialized');
-    }
     return trimixBaseInstance;
 }
--- a/free-sleep/server/dist/config.js
+++ b/free-sleep/server/dist/config.js
@@ -1,5 +1,7 @@
 import { existsSync, mkdirSync, readFileSync } from 'fs';
 import logger from './logger.js';
+// Adjustable base configuration file. Overridable via BASE_CONFIG_PATH; falls back to the default when unset or empty.
+export const BASE_CONFIG_PATH = process.env.BASE_CONFIG_PATH?.trim() || '/persistent/AdjustableBaseConfiguration.json';
 function checkIfDacSockPathConfigured() {
     try {
         // Check if the file exists
@@ -16,6 +18,27 @@
         logger.error(error);
     }
 }
+export var DeviceSpecialization;
+(function (DeviceSpecialization) {
+    DeviceSpecialization["Pod"] = "pod";
+    DeviceSpecialization["Pillow"] = "pillow";
+    DeviceSpecialization["Unknown"] = "unknown";
+})(DeviceSpecialization || (DeviceSpecialization = {}));
+const SPECIALIZATION_PATH = '/persistent/deviceinfo/specialization';
+function readSpecialization() {
+    try {
+        const value = readFileSync(SPECIALIZATION_PATH, 'utf8').trim().toLowerCase();
+        if (value === DeviceSpecialization.Pod)
+            return DeviceSpecialization.Pod;
+        if (value === DeviceSpecialization.Pillow)
+            return DeviceSpecialization.Pillow;
+        logger.warn(`Unrecognized device specialization '${value}'`);
+    }
+    catch (error) {
+        logger.debug(`Could not read device specialization: ${error}`);
+    }
+    return DeviceSpecialization.Unknown;
+}
 const FIRMWARE_MAP = {
     remoteDevMode: {
         dacLocation: `${process.env.DATA_FOLDER}/dac.sock`,
@@ -32,12 +55,16 @@
     dbFolder;
     lowDbFolder;
     remoteDevMode;
+    initBase;
+    specialization;
     dacSockPath;
     constructor() {
         if (!process.env.DATA_FOLDER || !process.env.ENV) {
             throw new Error('Missing DATA_FOLDER || ENV in env');
         }
         this.remoteDevMode = process.env.ENV === 'local';
+        this.initBase = existsSync(BASE_CONFIG_PATH);
+        this.specialization = readSpecialization();
         this.dacSockPath = this.detectSockPath();
         this.dbFolder = process.env.DATA_FOLDER;
         this.lowDbFolder = `${this.dbFolder}lowdb/`;
--- a/free-sleep/server/dist/db/prisma.js
+++ b/free-sleep/server/dist/db/prisma.js
@@ -5,14 +5,8 @@
     log: ['error', 'warn'],
 });
 prisma.$on('error', (event) => {
-    logger.error({
-        message: event.message,
-        target: event.target,
-    });
+    logger.error(`Prisma error: ${event.message} (target: ${event.target})`);
 });
 prisma.$on('warn', (event) => {
-    logger.warn({
-        message: event.message,
-        target: event.target,
-    });
+    logger.warn(`Prisma warning: ${event.message} (target: ${event.target})`);
 });
--- a/free-sleep/server/dist/logger.js
+++ b/free-sleep/server/dist/logger.js
@@ -1,10 +1,11 @@
 import fs from 'fs';
 import path from 'path';
 import winston from 'winston';
-import moment from 'moment';
+import moment from 'moment-timezone';
 import { format as utilFormat } from 'node:util';
 const LOG_LEVELS = ['debug', 'info', 'warn', 'error'];
 const DEFAULT_LOG_LEVEL = 'warn';
+const DEFAULT_LOG_TIMEZONE = 'America/Chicago';
 const isLogLevel = (value) => LOG_LEVELS.includes(value);
 // Reads LOG_LEVEL (debug, info, warn, error). Falls back to the default when it is unset or not a known level.
 function resolveLogLevel() {
@@ -16,6 +17,17 @@
     console.warn(`Unknown LOG_LEVEL '${process.env.LOG_LEVEL}', using '${DEFAULT_LOG_LEVEL}'. Valid levels: ${LOG_LEVELS.join(', ')}`);
     return DEFAULT_LOG_LEVEL;
 }
+// Reads LOG_TIMEZONE (an IANA name such as America/Chicago). Falls back to the default when it is unset or unknown.
+function resolveLogTimeZone() {
+    const requested = (process.env.LOG_TIMEZONE || '').trim();
+    if (!requested)
+        return DEFAULT_LOG_TIMEZONE;
+    if (moment.tz.zone(requested))
+        return requested;
+    console.warn(`Unknown LOG_TIMEZONE '${requested}', using '${DEFAULT_LOG_TIMEZONE}'.`);
+    return DEFAULT_LOG_TIMEZONE;
+}
+const LOG_TIMEZONE = resolveLogTimeZone();
 // Adds a file transport under <DATA_FOLDER>/logs when that folder is writable. Otherwise logs go to the console only.
 function createFileTransports() {
     const dataFolder = process.env.DATA_FOLDER || '/persistent/free-sleep-data/';
@@ -50,7 +62,8 @@
 const logger = winston.createLogger({
     level: resolveLogLevel(),
     format: winston.format.combine(winston.format.timestamp({
-        format: () => moment.utc().format('YYYY-MM-DD HH:mm:ss.SSS [UTC]'),
+        // Zone abbreviation (CST/CDT for Chicago) comes from the zone itself, so DST is shown correctly.
+        format: () => moment.tz(LOG_TIMEZONE).format('YYYY-MM-DD HH:mm:ss.SSS z'),
     }), printLogLine),
     transports: [
         new winston.transports.Console({
@@ -71,6 +84,16 @@
         line: match[2],
     };
 }
+// Renders a non-string log message as readable text.
+function describe(value) {
+    if (value instanceof Error)
+        return value.stack || value.message;
+    if (typeof value === 'object' && value !== null) {
+        // JSON.stringify drops Error's non-enumerable message and stack, so copy them out explicitly.
+        return JSON.stringify(value, (_key, v) => v instanceof Error ? { name: v.name, message: v.message, stack: v.stack } : v);
+    }
+    return String(value);
+}
 // Keeps winston's own method for each level so the wrapper below can delegate to it.
 const original = {};
 LOG_LEVELS.forEach(level => {
@@ -87,8 +110,10 @@
             }
             return String(arg);
         }).join(' ');
+        // Non-string messages (Errors, plain objects) would otherwise print as "[object Object]".
+        const text = typeof message === 'string' ? message : describe(message);
         // Support %s, %d, etc.
-        const finalMessage = extra ? utilFormat(message, ...args) : message;
+        const finalMessage = extra ? utilFormat(text, ...args) : text;
         original[level](finalMessage, caller);
     });
 });
--- a/free-sleep/server/dist/routes/baseControl/baseControl.js
+++ b/free-sleep/server/dist/routes/baseControl/baseControl.js
@@ -8,18 +8,23 @@
 // GET /api/base-control - last known position read from memory, plus whether a base is configured
 router.get('/base-control', async (_req, res) => {
     try {
-        const isConfigured = await getTrimixBase().isConfigured();
+        // A base that was never initialized (no base config) is not configured.
+        const base = getTrimixBase();
+        const isConfigured = base ? await base.isConfigured() : false;
+        if (!isConfigured) {
+            return res.status(503).json({ error: 'Base control is not configured' });
+        }
         const baseStatus = memoryDB.data?.baseStatus ?? {
             head: 0,
             feet: 0,
             isMoving: false,
             lastUpdate: new Date().toISOString(),
         };
-        res.json({ ...baseStatus, isConfigured });
+        return res.status(200).json({ ...baseStatus, isConfigured });
     }
     catch (error) {
         logger.error('Error getting base status:', error);
-        res.status(500).json({ error: 'Failed to get base status' });
+        return res.status(500).json({ error: 'Failed to get base status' });
     }
 });
 // POST /api/base-control - move to an explicit head/feet angle
@@ -32,8 +37,13 @@
     }
     try {
         logger.info('Received base position: %s', parsedPosition.data);
+        const base = getTrimixBase();
+        if (!base) {
+            res.status(503).json({ error: 'Base control is not configured' });
+            return;
+        }
         // Position and movement status are updated by BLE notifications, not here.
-        await getTrimixBase().setPosition(parsedPosition.data);
+        await base.setPosition(parsedPosition.data);
         res.json({ success: true, position: parsedPosition.data });
     }
     catch (error) {
@@ -52,7 +62,12 @@
     const position = BASE_PRESETS[preset];
     try {
         logger.info(`Setting base to ${preset} preset:`, position);
-        await getTrimixBase().setPosition(position);
+        const base = getTrimixBase();
+        if (!base) {
+            res.status(503).json({ error: 'Base control is not configured' });
+            return;
+        }
+        await base.setPosition(position);
         res.json({ success: true, preset, position });
     }
     catch (error) {
@@ -64,7 +79,12 @@
 router.post('/base-control/stop', async (_req, res) => {
     try {
         logger.info('Emergency stop requested');
-        await getTrimixBase().stop();
+        const base = getTrimixBase();
+        if (!base) {
+            res.status(503).json({ error: 'Base control is not configured' });
+            return;
+        }
+        await base.stop();
         res.json({ success: true, message: 'Stop command sent' });
     }
     catch (error) {
--- a/free-sleep/server/dist/routes/metrics/presence.js
+++ b/free-sleep/server/dist/routes/metrics/presence.js
@@ -62,7 +62,7 @@
         return res.status(200).json(presenceData);
     }
     catch (error) {
-        console.error('Error updating presence:', error);
+        logger.error('Error updating presence:', error);
         return res.status(500).json({
             error: 'Internal server error',
             message: error.message
--- a/free-sleep/server/dist/server.js
+++ b/free-sleep/server/dist/server.js
@@ -52,7 +52,7 @@
         if (finishedExiting)
             return;
         const error = new Error('Could not close connections in time. Forcing shutdown.');
-        logger.error({ error });
+        logger.error('Forced shutdown:', error);
         process.exit(1);
     }, 15_000);
     logger.debug('Stopping node-schedule');
@@ -103,8 +103,9 @@
     await initSettingsDB();
     await initSchedulesDB();
     await initServicesDB();
-    // Base control reads memoryDB when it starts, so it must come after initMemoryDB
-    initTrimixBase();
+    // Base control reads memoryDB when it starts, so it must come after initMemoryDB.
+    if (config.initBase)
+        initTrimixBase();
     setupMiddleware(app);
     registerRoutes(app);
     startJobScheduler();
--- a/free-sleep/server/dist/setup/routes.js
+++ b/free-sleep/server/dist/setup/routes.js
@@ -52,7 +52,6 @@
         const body = { error: { message: err?.message || 'Internal Server Error' } };
         if (!isProd)
             body.error.stack = err?.stack;
-        logger.error(body);
         logger.error(JSON.stringify(body));
         res.status(status).json(body);
     });
--- a/free-sleep/server/public/index.js
+++ b/free-sleep/server/public/index.js
@@ -49279,6 +49279,22 @@
 var import_moment_timezone = /* @__PURE__ */ __toESM(require_moment_timezone(), 1);
 var baseURL = `${window.location.origin}`;
 var axiosInstance = axios.create({ baseURL: `${baseURL}/api/` });
+axiosInstance.interceptors.request.use((config) => {
+    config.startedAt = performance.now();
+    return config;
+});
+axiosInstance.interceptors.response.use((response) => {
+    const config = response.config;
+    const elapsed = config.startedAt !== void 0 ? Math.round(performance.now() - config.startedAt) : void 0;
+    console.log(`[api] ${config.method?.toUpperCase()} ${config.url} succeeded (HTTP ${response.status})` + (elapsed !== void 0 ? ` in ${elapsed}ms` : ""));
+    return response;
+}, (error) => {
+    const config = error?.config;
+    const elapsed = config?.startedAt !== void 0 ? Math.round(performance.now() - config.startedAt) : void 0;
+    const reason = error?.response ? `HTTP ${error.response.status}` : error?.message ?? "unknown error";
+    console.error(`[api] ${config?.method?.toUpperCase()} ${config?.url} failed (${reason})` + (elapsed !== void 0 ? ` after ${elapsed}ms` : ""));
+    return Promise.reject(error);
+});
 //#endregion
 //#region src/api/settings.ts
 var useSettings = () => useQuery({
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

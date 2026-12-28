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
--- a/free-sleep/server/dist/8sleep/deviceApi.js
+++ b/free-sleep/server/dist/8sleep/deviceApi.js
@@ -9,6 +9,6 @@
     // and the client will crash disconnecting from device-api - this is safe, it's correctly cleaned-up,
     // deviceApiLoop will take care of reconnecting to device-api
     const response = await franken.callFunction(command, arg);
-    logger.debug(response);
+    logger.debug('response:', response);
     return response;
 }
--- a/free-sleep/server/dist/8sleep/loadDeviceStatus.js
+++ b/free-sleep/server/dist/8sleep/loadDeviceStatus.js
@@ -23,6 +23,8 @@
     doubleTap: z.string().optional(),
     tripleTap: z.string().optional(),
     quadTap: z.string().optional(),
+    leftPillowLabel: z.string().optional(),
+    rightPillowLabel: z.string().optional(),
 });
 // Reads & validates the raw response data from socket and converts it to an object
 const parseRawDeviceData = (response) => {
@@ -171,6 +173,12 @@
         },
         waterLevel: rawDeviceData.waterLevel,
         isPriming: rawDeviceData.priming === 'true',
+        leftPillowLabel: rawDeviceData.leftPillowLabel === undefined || rawDeviceData.leftPillowLabel === 'null'
+            ? null
+            : rawDeviceData.leftPillowLabel.replace(/^"|"$/g, ''),
+        rightPillowLabel: rawDeviceData.rightPillowLabel === undefined || rawDeviceData.rightPillowLabel === 'null'
+            ? null
+            : rawDeviceData.rightPillowLabel.replace(/^"|"$/g, ''),
         settings: decodeSettings(rawDeviceData.settings),
         wifiStrength: WIFI_SIGNAL_STRENGTH,
     };
--- a/free-sleep/server/dist/config.js
+++ b/free-sleep/server/dist/config.js
@@ -4,7 +4,6 @@
 import { getDataFolder } from './paths.js';
 // Adjustable base configuration file. Overridable via BASE_CONFIG_PATH; falls back to the default when unset or empty.
 const BASE_CONFIG_PATH_DEFAULT = '/persistent/AdjustableBaseConfiguration.json';
-const SPECIALIZATION_PATH = '/persistent/deviceinfo/specialization';
 const POD3_DAC_SOCK_PATH = '/deviceinfo/dac.sock';
 // Reads <data folder>/dac_sock_path.txt, which overrides the dac.sock location when present.
 function readDacSockPathOverride(dataFolder) {
@@ -20,26 +19,6 @@
         logger.error(error);
     }
 }
-export var DeviceSpecialization;
-(function (DeviceSpecialization) {
-    DeviceSpecialization["Pod"] = "pod";
-    DeviceSpecialization["Pillow"] = "pillow";
-    DeviceSpecialization["Unknown"] = "unknown";
-})(DeviceSpecialization || (DeviceSpecialization = {}));
-function readSpecialization() {
-    try {
-        const value = readFileSync(SPECIALIZATION_PATH, 'utf8').trim().toLowerCase();
-        if (value === DeviceSpecialization.Pod)
-            return DeviceSpecialization.Pod;
-        if (value === DeviceSpecialization.Pillow)
-            return DeviceSpecialization.Pillow;
-        logger.warn(`Unrecognized device specialization '${value}'`);
-    }
-    catch (error) {
-        logger.debug(`Could not read device specialization: ${error}`);
-    }
-    return DeviceSpecialization.Unknown;
-}
 // Reads the environment only. Files and folders are touched later, by ensureDataFolders() or on first access of a getter.
 class Config {
     static instance;
@@ -48,7 +27,6 @@
     remoteDevMode;
     baseConfigPath;
     resolvedDacSockPath;
-    resolvedSpecialization;
     constructor() {
         if (!process.env.DATA_FOLDER || !process.env.ENV) {
             throw new Error('Missing DATA_FOLDER || ENV in env');
@@ -62,10 +40,6 @@
     get initBase() {
         return existsSync(this.baseConfigPath);
     }
-    get specialization() {
-        this.resolvedSpecialization ??= readSpecialization();
-        return this.resolvedSpecialization;
-    }
     get dacSockPath() {
         this.resolvedDacSockPath ??= this.detectSockPath();
         return this.resolvedDacSockPath;
--- a/free-sleep/server/dist/routes/deviceStatus/deviceStatusSchema.js
+++ b/free-sleep/server/dist/routes/deviceStatus/deviceStatusSchema.js
@@ -33,6 +33,8 @@
         branch: z.string(),
     }),
     wifiStrength: z.number(),
+    leftPillowLabel: z.string().nullable(),
+    rightPillowLabel: z.string().nullable(),
 }).strict();
 export var Version;
 (function (Version) {
--- a/free-sleep/server/dist/routes/deviceStatus/updateDeviceStatus.js
+++ b/free-sleep/server/dist/routes/deviceStatus/updateDeviceStatus.js
@@ -30,7 +30,9 @@
         logger.debug('One side is in away mode, updating both sides...');
     }
     if (isOn !== undefined) {
-        const onDuration = isOn ? '43200' : '0';
+        // Duration sent to the device when a side is turned on: 12 hours.
+        const TWELVE_HOURS_IN_SECONDS = (12 * 3600).toString(); // i.e. 43200
+        const onDuration = isOn ? TWELVE_HOURS_IN_SECONDS : '0';
         if (updateLeft)
             await executeFunction('LEFT_TEMP_DURATION', onDuration);
         if (updateRight)
--- a/free-sleep/server/public/index.js
+++ b/free-sleep/server/public/index.js
@@ -70126,7 +70126,9 @@
         version: stringType(),
         branch: stringType()
     }),
-    wifiStrength: numberType()
+    wifiStrength: numberType(),
+    leftPillowLabel: stringType().nullable(),
+    rightPillowLabel: stringType().nullable()
 }).strict();
 var Version = /* @__PURE__ */ function(Version) {
     Version["NotFound"] = "Version not found";
@@ -72375,12 +72377,12 @@
             variant: "caption",
             color: "text.secondary",
             component: "p",
-            title: "034787d0c7ae7ee9e40028b803f70a045a3179b5",
+            title: "807dfce08abf5fb3465792b019c2743aada4f34b",
             children: [
                 "Commit ",
-                "034787d0c7ae7ee9e40028b803f70a045a3179b5".slice(0, 7),
+                "807dfce08abf5fb3465792b019c2743aada4f34b".slice(0, 7),
                 " · ",
-                formatCommitDate("2026-12-24T01:04:18-06:00")
+                formatCommitDate("2026-12-27T18:17:25-06:00")
             ]
         })
     });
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

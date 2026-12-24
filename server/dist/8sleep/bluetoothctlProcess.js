import { spawn } from 'child_process';
import { accessSync, constants, statSync } from 'fs';
import { delimiter, join } from 'path';
const BLUETOOTH_CTL_BINARY = 'bluetoothctl';
// True when `file` is a regular file the current user can execute.
function isExecutableFile(file) {
    try {
        if (!statSync(file).isFile())
            return false;
        accessSync(file, constants.X_OK);
        return true;
    }
    catch {
        return false;
    }
}
// Returns true when an executable named `binary` exists in any PATH directory.
function isBinaryOnPath(binary) {
    const pathDirs = (process.env.PATH || '').split(delimiter).filter(Boolean);
    return pathDirs.some((dir) => isExecutableFile(join(dir, binary)));
}
// Throws at startup when bluetoothctl is not installed.
export function assertBluetoothCtlAvailable() {
    if (isBinaryOnPath(BLUETOOTH_CTL_BINARY))
        return;
    throw new Error(`${BLUETOOTH_CTL_BINARY} not found on PATH`);
}
// Spawns bluetoothctl directly. No shell is involved, so the PATH lookup is the only resolution step.
export function spawnBluetoothCtl() {
    assertBluetoothCtlAvailable();
    return spawn(BLUETOOTH_CTL_BINARY, []);
}

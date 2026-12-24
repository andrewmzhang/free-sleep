import { ChildProcess, spawn } from 'child_process';
import { accessSync, constants, statSync } from 'fs';
import { delimiter, join } from 'path';

const BLUETOOTH_CTL_BINARY = 'bluetoothctl';

// Minimal surface of bluetoothctl that TriMixBaseControl relies on.
export interface BleProcess {
  stdin: { write(data: string): boolean } | null;
  stdout: { on(event: 'data', listener: (data: Buffer) => void): unknown } | null;
  stderr: { on(event: 'data', listener: (data: Buffer) => void): unknown } | null;

  on(event: 'close', listener: (code: number | null) => void): unknown;
}

// True when `file` is a regular file the current user can execute.
function isExecutableFile(file: string): boolean {
  try {
    if (!statSync(file).isFile()) return false;
    accessSync(file, constants.X_OK);
    return true;
  } catch {
    return false;
  }
}

// Returns true when an executable named `binary` exists in any PATH directory.
function isBinaryOnPath(binary: string): boolean {
  const pathDirs = (process.env.PATH || '').split(delimiter).filter(Boolean);
  return pathDirs.some((dir) => isExecutableFile(join(dir, binary)));
}

// Throws at startup when bluetoothctl is not installed.
export function assertBluetoothCtlAvailable(): void {
  if (isBinaryOnPath(BLUETOOTH_CTL_BINARY)) return;
  throw new Error(`${BLUETOOTH_CTL_BINARY} not found on PATH`);
}

// Spawns bluetoothctl directly. No shell is involved, so the PATH lookup is the only resolution step.
export function spawnBluetoothCtl(): BleProcess {
  assertBluetoothCtlAvailable();
  return spawn(BLUETOOTH_CTL_BINARY, []) as ChildProcess & BleProcess;
}

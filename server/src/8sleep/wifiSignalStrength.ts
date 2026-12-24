import { exec } from 'child_process';
import logger from '../logger.js';

type ExecResult = { ok: true; stdout: string } | { ok: false; error: string };

function execAsync(cmd: string): Promise<ExecResult> {
  return new Promise((resolve) => {
    exec(cmd, { timeout: 2000 }, (error, stdout) => {
      if (error) {
        resolve({ ok: false, error: error.message.trim() });
        return;
      }
      // stderr is ignored: nmcli can print warnings while stdout is still valid.
      resolve({ ok: true, stdout: stdout.trim() });
    });
  });
}

export let WIFI_SIGNAL_STRENGTH = 0;

export async function loadWifiSignalStrength(): Promise<number> {
  try {
    const result = await execAsync('nmcli -t -f ACTIVE,SSID,SIGNAL dev wifi');
    if (!result.ok) {
      return 0;
    }

    const activeLine = result.stdout
      .split('\n')
      .find((line) => line.startsWith('yes:'));
    if (!activeLine) {
      return 0;
    }

    // SIGNAL is the last field. SSIDs can contain escaped colons, so do not index by position.
    WIFI_SIGNAL_STRENGTH = Number(activeLine.split(':').at(-1)) || 0;
    return WIFI_SIGNAL_STRENGTH;
  } catch (error) {
    logger.error(error);
    return 0;
  }
}

import { exec } from 'child_process';
import logger from '../logger.js';
export default function reboot() {
    logger.debug('Rebooting pod...');
    exec('sudo /sbin/reboot', (error, stdout, stderr) => {
        if (error) {
            logger.error(`Error: ${error.message}`);
            return;
        }
        // A warning on stderr does not mean the reboot failed.
        if (stderr) {
            logger.warn(`Stderr: ${stderr}`);
        }
        logger.debug(`Stdout: ${stdout}`);
    });
}

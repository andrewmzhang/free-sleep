import logger from '../logger.js';
import { execFile } from 'child_process';
import fs from 'fs';

const { promises: fsPromises } = fs;

type ExecutePythonScriptArgs = {
  script: string;
  cwd?: string;
  args?: string[];
};
export const executePythonScript = async ({ script, args = [] }: ExecutePythonScriptArgs) => {
  const pythonExecutable = '/home/dac/venv/bin/python';

  try {
    await fsPromises.access(pythonExecutable, fs.constants.X_OK);
  } catch {
    logger.debug(`Not executing python script, ${pythonExecutable} does not exist!`);
    return;
  }

  // Pass arguments as an argv array so no shell parses them.
  const argv = ['-B', script, ...args];
  logger.info(`Executing: ${pythonExecutable} ${argv.join(' ')}`);

  execFile(pythonExecutable, argv, { env: { ...process.env } }, (error, stdout, stderr) => {
    if (error) {
      logger.error(`Execution error: ${error.message}`);
      return;
    }
    if (stderr) {
      logger.error(`Python stderr: ${stderr}`);
    }
    if (stdout) {
      logger.info(`Python stdout: ${stdout}`);
    }
  });
};

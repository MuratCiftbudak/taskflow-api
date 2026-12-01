import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export const config = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  dataFile: process.env.DATA_FILE || path.join(rootDir, 'data', 'tasks.json'),
  logFile: process.env.LOG_FILE || path.join(rootDir, 'logs', 'requests.log'),
  logToFile: process.env.LOG_TO_FILE === 'true',
};

import fs from 'node:fs/promises';
import path from 'node:path';
import { config } from '../config.js';

export function logger(req, res, next) {
  const started = process.hrtime.bigint();
  res.on('finish', () => {
    const entry = {
      timestamp: new Date().toISOString(),
      method: req.method,
      endpoint: req.originalUrl,
      statusCode: res.statusCode,
      durationMs: Number(process.hrtime.bigint() - started) / 1e6,
    };
    const line = JSON.stringify(entry);
    console.log(line);
    if (config.logToFile) {
      fs.mkdir(path.dirname(config.logFile), { recursive: true })
        .then(() => fs.appendFile(config.logFile, `${line}\n`))
        .catch((error) => console.error('Log file write failed:', error.message));
    }
  });
  next();
}

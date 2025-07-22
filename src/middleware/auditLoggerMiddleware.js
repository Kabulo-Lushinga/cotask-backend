// src/middlewares/auditLogger.js
import fs from 'fs';
import path from 'path';

export const auditLogger = (actionType) => {
  return (req, res, next) => {
    const log = {
      timestamp: new Date().toISOString(),
      user: req.user?.id || 'Anonymous',
      method: req.method,
      path: req.originalUrl,
      action: actionType,
      body: req.body,
    };

    const logsDir = path.join(process.cwd(), 'logs'); // Absolute path to logs/
    const logPath = path.join(logsDir, 'audit.log');

    // ✅ Create logs/ directory if it doesn't exist
    if (!fs.existsSync(logsDir)) {
      fs.mkdirSync(logsDir, { recursive: true });
    }

    fs.appendFileSync(logPath, JSON.stringify(log) + '\n', 'utf8');

    next();
  };
};

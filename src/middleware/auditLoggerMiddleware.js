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

    fs.appendFileSync(
      path.join('logs', 'audit.log'),
      JSON.stringify(log) + '\n',
      'utf8'
    );

    next();
  };
};

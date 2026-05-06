const { createLogger, format, transports } = require('winston');

// Strip sensitive fields from log metadata (SECURITY-03)
const sensitiveFields = ['password', 'passwordHash', 'token', 'authorization', 'resetToken'];

const stripSensitive = format((info) => {
  sensitiveFields.forEach((field) => {
    if (info[field]) info[field] = '[REDACTED]';
    if (info.meta && info.meta[field]) info.meta[field] = '[REDACTED]';
  });
  return info;
});

const logger = createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: format.combine(
    stripSensitive(),
    format.timestamp({ format: 'YYYY-MM-DDTHH:mm:ssZ' }),
    process.env.NODE_ENV === 'production'
      ? format.json()
      : format.combine(format.colorize(), format.simple())
  ),
  transports: [new transports.Console()],
});

module.exports = logger;

const logger = require('../config/logger');

// Global error handler — SECURITY-09, SECURITY-15
// Never expose stack traces or internal details to clients
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  const requestId = req.requestId || 'unknown';

  // Log full error server-side only
  logger.error('Unhandled error', {
    requestId,
    message: err.message,
    stack: process.env.NODE_ENV !== 'production' ? err.stack : undefined,
    path: req.path,
    method: req.method,
  });

  // Prisma known errors — map to user-friendly messages
  if (err.code === 'P2002') {
    const field = err.meta?.target?.[0] || 'field';
    return res.status(409).json({ error: `${field} already in use` });
  }

  // Validation errors from express-validator (passed via next)
  if (err.type === 'validation') {
    return res.status(422).json({ errors: err.errors });
  }

  // Auth errors
  if (err.status === 401) {
    return res.status(401).json({ error: err.message || 'Unauthorized' });
  }

  if (err.status === 403) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  if (err.status === 404) {
    return res.status(404).json({ error: 'Not found' });
  }

  // Generic fallback — never expose internals (SECURITY-09)
  return res.status(err.status || 500).json({ error: 'Internal server error' });
};

module.exports = errorHandler;

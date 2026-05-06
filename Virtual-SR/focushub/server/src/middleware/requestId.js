const { randomUUID } = require('crypto');

// Injects a unique request ID for log correlation (SECURITY-03)
const requestId = (req, res, next) => {
  req.requestId = randomUUID();
  res.setHeader('X-Request-Id', req.requestId);
  next();
};

module.exports = { requestId };

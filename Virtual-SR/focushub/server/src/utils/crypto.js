const { randomBytes, createHash } = require('crypto');

// Generate a cryptographically secure random token (raw — sent in email)
const generateResetToken = () => randomBytes(32).toString('hex');

// Hash the raw token for safe DB storage (SECURITY-12)
const hashToken = (rawToken) =>
  createHash('sha256').update(rawToken).digest('hex');

module.exports = { generateResetToken, hashToken };

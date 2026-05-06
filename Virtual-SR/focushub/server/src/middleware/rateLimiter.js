const rateLimit = require('express-rate-limit');

// General API rate limit — 100 requests per 15 minutes per IP (SECURITY-11)
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests, please try again later.' },
});

// Strict login rate limit — 5 attempts per 15 minutes per IP (SECURITY-12)
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many login attempts, please try again in 15 minutes.' },
  skipSuccessfulRequests: true,
});

module.exports = { generalLimiter, loginLimiter };

const { Router } = require('express');
const { body } = require('express-validator');
const { validate } = require('../middleware/validate');
const { loginLimiter } = require('../middleware/rateLimiter');
const { authenticate } = require('../middleware/auth');
const ctrl = require('../controllers/authController');

const router = Router();

// POST /api/auth/register
router.post('/register',
  body('username').trim().isLength({ min: 3, max: 50 }).matches(/^[a-zA-Z0-9_]+$/)
    .withMessage('Username must be 3–50 alphanumeric characters or underscores'),
  body('email').trim().isEmail().normalizeEmail()
    .withMessage('Please enter a valid email address'),
  body('password').isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters'),
  validate,
  ctrl.register
);

// POST /api/auth/login
router.post('/login',
  loginLimiter,
  body('email').trim().isEmail().normalizeEmail().withMessage('Valid email required'),
  body('password').notEmpty().withMessage('Password required'),
  validate,
  ctrl.login
);

// POST /api/auth/logout
router.post('/logout', authenticate, ctrl.logout);

// POST /api/auth/forgot-password
router.post('/forgot-password',
  body('email').trim().isEmail().normalizeEmail().withMessage('Valid email required'),
  validate,
  ctrl.forgotPassword
);

// POST /api/auth/reset-password
router.post('/reset-password',
  body('token').notEmpty().withMessage('Token required'),
  body('newPassword').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  validate,
  ctrl.resetPassword
);

// GET /api/auth/me
router.get('/me', authenticate, ctrl.getMe);

module.exports = router;

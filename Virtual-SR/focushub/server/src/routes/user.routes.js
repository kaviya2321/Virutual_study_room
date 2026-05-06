const { Router } = require('express');
const { body, param } = require('express-validator');
const multer = require('multer');
const { validate } = require('../middleware/validate');
const { authenticate } = require('../middleware/auth');
const ctrl = require('../controllers/userController');

const router = Router();

// multer — memory storage, 2MB limit (SECURITY-05)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024 },
});

// Optional auth middleware — attaches req.user if token present, but doesn't block if missing
const optionalAuth = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) return next();
  try {
    const { verifyToken } = require('../utils/jwt');
    const prisma = require('../config/database');
    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);
    const user = await prisma.user.findUnique({
      where: { id: decoded.sub },
      select: { id: true, username: true, email: true },
    });
    if (user) req.user = user;
  } catch (_) { /* ignore invalid token */ }
  next();
};

// GET /api/users/:username — public profile (email shown only to owner)
router.get('/:username',
  optionalAuth,
  param('username').trim().isLength({ min: 1, max: 50 }).escape(),
  validate,
  ctrl.getProfile
);

// PUT /api/users/me — update own profile (protected)
router.put('/me',
  authenticate,
  body('username').optional().trim().isLength({ min: 3, max: 50 }).matches(/^[a-zA-Z0-9_]+$/)
    .withMessage('Username must be 3–50 alphanumeric characters'),
  body('bio').optional().trim().isLength({ max: 500 }).escape()
    .withMessage('Bio must be under 500 characters'),
  validate,
  ctrl.updateProfile
);

// POST /api/users/me/avatar — upload profile picture
router.post('/me/avatar',
  authenticate,
  upload.single('avatar'),
  ctrl.uploadAvatarHandler
);

module.exports = router;

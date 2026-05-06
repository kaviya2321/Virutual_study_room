const { Router } = require('express');
const { body, param, query } = require('express-validator');
const { validate } = require('../middleware/validate');
const { authenticate } = require('../middleware/auth');
const ctrl = require('../controllers/roomController');

const router = Router();

// All room routes require authentication
router.use(authenticate);

// GET /api/rooms — list public rooms with optional search
router.get('/',
  query('search').optional().trim().isLength({ max: 100 }).escape(),
  validate,
  ctrl.listRooms
);

// GET /api/rooms/:id — get room details
router.get('/:id',
  param('id').isInt().toInt(),
  validate,
  ctrl.getRoom
);

// POST /api/rooms — create room
router.post('/',
  body('name').trim().isLength({ min: 1, max: 100 }).withMessage('Name must be 1–100 characters'),
  body('description').optional().trim().isLength({ max: 500 }).escape(),
  body('capacity').optional().isInt({ min: 1, max: 50 }).toInt().withMessage('Capacity must be 1–50'),
  body('isPrivate').optional().isBoolean().toBoolean(),
  body('password').optional().isLength({ min: 4 }).withMessage('Password must be at least 4 characters'),
  validate,
  ctrl.createRoom
);

// POST /api/rooms/:id/join — join room
router.post('/:id/join',
  param('id').isInt().toInt(),
  body('password').optional().isString(),
  validate,
  ctrl.joinRoom
);

// POST /api/rooms/:id/leave — leave room
router.post('/:id/leave',
  param('id').isInt().toInt(),
  validate,
  ctrl.leaveRoom
);

// DELETE /api/rooms/:id — delete room (creator only)
router.delete('/:id',
  param('id').isInt().toInt(),
  validate,
  ctrl.deleteRoom
);

module.exports = router;

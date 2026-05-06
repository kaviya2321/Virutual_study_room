const { Router } = require('express');
const { param } = require('express-validator');
const { validate } = require('../middleware/validate');
const { authenticate } = require('../middleware/auth');
const ctrl = require('../controllers/chatController');

const router = Router();

// GET /api/rooms/:id/messages — last 100 messages
router.get('/:id/messages',
  authenticate,
  param('id').isInt().toInt(),
  validate,
  ctrl.getMessages
);

module.exports = router;

const { Router } = require('express');
const { authenticate } = require('../middleware/auth');
const ctrl = require('../controllers/notificationController');

const router = Router();
router.use(authenticate);

router.get('/', ctrl.getNotifications);
router.put('/read-all', ctrl.markAllRead);

module.exports = router;

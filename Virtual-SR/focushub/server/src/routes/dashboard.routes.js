const { Router } = require('express');
const { param } = require('express-validator');
const { validate } = require('../middleware/validate');
const { authenticate } = require('../middleware/auth');
const { getDashboard } = require('../controllers/dashboardController');
const { getGlobalLeaderboard, getRoomLeaderboard } = require('../controllers/leaderboardController');

const router = Router();
router.use(authenticate);

router.get('/dashboard', getDashboard);
router.get('/leaderboard', getGlobalLeaderboard);
router.get('/rooms/:id/leaderboard', param('id').isInt().toInt(), validate, getRoomLeaderboard);

module.exports = router;

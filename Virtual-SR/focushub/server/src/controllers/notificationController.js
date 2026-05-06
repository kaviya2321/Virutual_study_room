const notifRepo = require('../repositories/notificationRepository');

const getNotifications = async (req, res, next) => {
  try {
    const notifications = await notifRepo.findByUser(req.user.id);
    const unreadCount = await notifRepo.getUnreadCount(req.user.id);
    res.json({ notifications, unreadCount });
  } catch (err) { next(err); }
};

const markAllRead = async (req, res, next) => {
  try {
    await notifRepo.markAllRead(req.user.id);
    res.json({ message: 'All notifications marked as read' });
  } catch (err) { next(err); }
};

module.exports = { getNotifications, markAllRead };

const userRepo = require('../repositories/userRepository');
const { uploadAvatar } = require('../services/cloudinaryService');

const getProfile = async (req, res, next) => {
  try {
    const user = await userRepo.findByUsername(req.params.username);
    if (!user) return res.status(404).json({ error: 'User not found' });

    // Get total study hours from sessions
    const prisma = require('../config/database');
    const sessionAgg = await prisma.studySession.aggregate({
      where: { userId: user.id, sessionType: 'focus', completed: true },
      _sum: { durationMinutes: true },
      _count: true,
    });
    const totalHours = Math.floor((sessionAgg._sum.durationMinutes || 0) / 60);
    const totalPomodoros = sessionAgg._count;

    const { computeLevel } = require('../utils/levelUtils');

    // Object-level auth: only return email to the profile owner
    const isOwner = req.user?.id === user.id;

    res.json({
      id: user.id,
      username: user.username,
      email: isOwner ? user.email : undefined,
      bio: user.bio,
      avatarUrl: user.avatarUrl,
      xpPoints: user.xpPoints,
      level: computeLevel(user.xpPoints),
      studyStreak: user.studyStreak,
      totalHours,
      totalPomodoros,
      createdAt: user.createdAt,
    });
  } catch (err) { next(err); }
};

const updateProfile = async (req, res, next) => {
  try {
    const { username, bio } = req.body;

    // IDOR prevention — users can only update their own profile (SECURITY-08)
    if (username) {
      const existing = await userRepo.findByUsername(username);
      if (existing && existing.id !== req.user.id) {
        return res.status(409).json({ error: 'Username already taken' });
      }
    }

    const updated = await userRepo.updateProfile(req.user.id, {
      ...(username && { username }),
      ...(bio !== undefined && { bio }),
    });

    res.json({
      id: updated.id,
      username: updated.username,
      bio: updated.bio,
      avatarUrl: updated.avatarUrl,
    });
  } catch (err) { next(err); }
};

module.exports = { getProfile, updateProfile };

const uploadAvatarHandler = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No image file provided' });

    // Validate mime type (SECURITY-05)
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(req.file.mimetype)) {
      return res.status(422).json({ error: 'Only JPEG, PNG, and WebP images are allowed' });
    }

    const avatarUrl = await uploadAvatar(req.file.buffer, req.user.id);
    await userRepo.updateProfile(req.user.id, { avatarUrl });
    res.json({ avatarUrl });
  } catch (err) { next(err); }
};

module.exports = { getProfile, updateProfile, uploadAvatarHandler };

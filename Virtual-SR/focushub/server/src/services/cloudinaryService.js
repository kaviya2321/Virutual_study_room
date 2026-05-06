const cloudinary = require('../config/cloudinary');
const logger = require('../config/logger');

// Upload image buffer to Cloudinary (SECURITY-08: only authenticated users reach this)
const uploadAvatar = async (buffer, userId) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'focushub/avatars',
        public_id: `user_${userId}`,
        overwrite: true,
        transformation: [{ width: 200, height: 200, crop: 'fill', gravity: 'face' }],
        resource_type: 'image',
      },
      (error, result) => {
        if (error) { logger.error('Cloudinary upload error', { message: error.message }); reject(error); }
        else resolve(result.secure_url);
      }
    );
    stream.end(buffer);
  });
};

module.exports = { uploadAvatar };

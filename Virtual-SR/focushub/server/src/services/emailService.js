const resend = require('../config/resend');
const logger = require('../config/logger');

/**
 * Send a password reset email via Resend (free tier: 100/day)
 * SECURITY-12: token is raw (only in email), never logged
 */
const sendPasswordReset = async (toEmail, resetUrl) => {
  try {
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'noreply@focushub.app',
      to: toEmail,
      subject: 'FocusHub — Reset your password',
      html: `
        <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
          <h2 style="color: #7c3aed;">Reset your FocusHub password</h2>
          <p>Click the button below to reset your password. This link expires in <strong>1 hour</strong>.</p>
          <a href="${resetUrl}"
             style="display:inline-block;padding:12px 24px;background:#7c3aed;color:#fff;border-radius:8px;text-decoration:none;font-weight:bold;">
            Reset Password
          </a>
          <p style="color:#888;font-size:12px;margin-top:24px;">
            If you didn't request this, you can safely ignore this email.
          </p>
        </div>
      `,
    });
    logger.info('Password reset email sent', { to: toEmail });
  } catch (err) {
    // Log error but don't expose to caller — reset flow always returns success
    logger.error('Failed to send password reset email', { message: err.message });
  }
};

module.exports = { sendPasswordReset };

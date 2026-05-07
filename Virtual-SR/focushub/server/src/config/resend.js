const { Resend } = require('resend');

// Use a dummy key if not configured — email won't send but server won't crash
const resend = new Resend(process.env.RESEND_API_KEY || 're_placeholder_key');

module.exports = resend;

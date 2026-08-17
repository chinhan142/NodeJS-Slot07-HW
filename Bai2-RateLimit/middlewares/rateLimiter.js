const rateLimit = require('express-rate-limit');

// Rate limiter dành riêng cho API Đăng nhập nhằm ngăn chặn tấn công Brute-force
const loginLimiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 phút
  max: parseInt(process.env.RATE_LIMIT_MAX_ATTEMPTS) || 5, // Tối đa 5 lần gửi request từ 1 IP
  standardHeaders: true, // Trả về thông tin RateLimit-* trong response header
  legacyHeaders: false, // Tắt header X-RateLimit-* cũ
  message: {
    status: 429,
    error: 'Too Many Requests',
    message: 'Bạn đã thử đăng nhập quá 5 lần trong vòng 15 phút. Vui lòng thử lại sau!',
  },
});

module.exports = {
  loginLimiter,
};

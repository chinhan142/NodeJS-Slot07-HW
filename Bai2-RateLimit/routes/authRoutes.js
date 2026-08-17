const express = require('express');
const router = express.Router();
const { login } = require('../controllers/authController');
const { loginLimiter } = require('../middlewares/rateLimiter');

// Gắn chốt chặn loginLimiter trực tiếp trước controller xử lý đăng nhập
router.post('/login', loginLimiter, login);

module.exports = router;

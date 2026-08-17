const express = require('express');
const router = express.Router();
const { login, refreshToken, logout } = require('../controllers/authController');

// 1. Endpoint Đăng Nhập: POST /api/auth/login
router.post('/login', login);

// 2. Endpoint Cấp mới Access Token: POST /api/auth/refresh-token
router.post('/refresh-token', refreshToken);

// 3. Endpoint Đăng xuất: POST /api/auth/logout
router.post('/logout', logout);

module.exports = router;

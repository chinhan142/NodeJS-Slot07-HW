const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5003;

app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

mongoose
  .connect(process.env.MONGO_URI || 'mongodb://localhost:27017/session07_auth')
  .then(() => console.log('[Bai4] Kết nối MongoDB thành công!'))
  .catch((err) => console.log('[Bai4] MongoDB chưa khởi chạy, tự động bật chế độ Mock Auth (email: user@example.com / password123)'));

app.listen(PORT, () => {
  console.log(`[Bài 4] Server Auth Middleware đang chạy tại port: ${PORT}`);
  console.log(`[Test Đăng Nhập]: POST http://localhost:${PORT}/api/auth/login`);
  console.log(`[Test Protected Route]: GET http://localhost:${PORT}/api/users/profile (với Header Authorization: Bearer <accessToken>)`);
});

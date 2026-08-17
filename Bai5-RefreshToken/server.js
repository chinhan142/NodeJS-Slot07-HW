const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5004;

app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

mongoose
  .connect(process.env.MONGO_URI || 'mongodb://localhost:27017/session07_auth')
  .then(() => console.log('[Bai5] Kết nối MongoDB thành công!'))
  .catch((err) => console.log('[Bai5] MongoDB chưa chạy, hệ thống chuyển sang sử dụng chế độ Mock Auth (Email: user@example.com / Password: password123)'));

app.listen(PORT, () => {
  console.log(`[Bài 5] Server Refresh Token Lifecycle đang chạy tại port: ${PORT}`);
  console.log(`[1. API Login]: POST http://localhost:${PORT}/api/auth/login`);
  console.log(`[2. API Protected Profile]: GET http://localhost:${PORT}/api/users/profile`);
  console.log(`[3. API Refresh Token]: POST http://localhost:${PORT}/api/auth/refresh-token`);
  console.log(`[4. API Logout]: POST http://localhost:${PORT}/api/auth/logout`);
});

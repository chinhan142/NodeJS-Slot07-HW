const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const authRoutes = require('./routes/authRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5002;

app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);

// Kết nối MongoDB (nếu có server MongoDB đang chạy)
mongoose
  .connect(process.env.MONGO_URI || 'mongodb://localhost:27017/session07_auth')
  .then(() => console.log('[Bai3] Kết nối MongoDB thành công!'))
  .catch((err) => console.log('[Bai3] MongoDB không sẵn sàng, chuyển sang chế độ Mock User sẵn có (Email: user@example.com / Pass: password123)'));

app.listen(PORT, () => {
  console.log(`[Bài 3] Server đang chạy tại port: ${PORT}`);
  console.log(`[Thử nghiệm API]: POST http://localhost:${PORT}/api/auth/login`);
});

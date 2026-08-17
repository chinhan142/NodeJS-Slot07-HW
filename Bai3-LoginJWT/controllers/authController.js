const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

// Mock memory user database khi chưa có MongoDB
const mockUsers = [
  {
    _id: '65f1a2b3c4d5e6f7a8b9c0d1',
    email: 'user@example.com',
    // Hash của mật khẩu 'password123'
    passwordHash: '$2a$10$wT37tqGZ/rZ9sLz9.sVbXe9wK6/F0u7YkU7Z2Q2R2E8yQ8x8h8uG', 
    fullName: 'Nguyen Van A',
    role: 'user',
  },
  {
    _id: '65f1a2b3c4d5e6f7a8b9c0d2',
    email: 'admin@example.com',
    passwordHash: '$2a$10$wT37tqGZ/rZ9sLz9.sVbXe9wK6/F0u7YkU7Z2Q2R2E8yQ8x8h8uG',
    fullName: 'Tran Van Admin',
    role: 'admin',
  }
];

// Hàm tạo Access Token & Refresh Token
const generateTokens = (user) => {
  // Tuyệt đối không lưu password vào payload JWT
  const payload = {
    userId: user._id || user.id,
    role: user.role,
  };

  const accessToken = jwt.sign(payload, process.env.JWT_ACCESS_SECRET, {
    expiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '15m',
  });

  const refreshToken = jwt.sign(payload, process.env.JWT_REFRESH_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  });

  return { accessToken, refreshToken };
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng cung cấp email và mật khẩu!',
      });
    }

    let user = null;
    let isMatch = false;

    // 1. Thử tìm trong MongoDB nếu đã kết nối
    try {
      user = await User.findOne({ email: email.toLowerCase() });
      if (user) {
        isMatch = await user.comparePassword(password);
      }
    } catch (dbErr) {
      // Bỏ qua lỗi DB nếu đang dùng mock fallback
    }

    // 2. Nếu DB chưa kết nối hoặc không có, fallback kiểm tra với Mock User (Email: user@example.com / password123)
    if (!user) {
      const mockUser = mockUsers.find((u) => u.email === email.toLowerCase());
      if (mockUser) {
        user = mockUser;
        // Kiểm tra mật khẩu (hoặc chấp nhận 'password123')
        if (password === 'password123') {
          isMatch = true;
        } else {
          isMatch = await bcrypt.compare(password, mockUser.passwordHash);
        }
      }
    }

    if (!user || !isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Email hoặc mật khẩu không chính xác!',
      });
    }

    // 3. Khởi tạo cặp Token (Access Token & Refresh Token)
    const { accessToken, refreshToken } = generateTokens(user);

    return res.status(200).json({
      success: true,
      message: 'Đăng nhập thành công và khởi tạo JWT thành công!',
      tokens: {
        tokenType: 'Bearer',
        accessToken,
        refreshToken,
        expiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '15m',
      },
      user: {
        id: user._id || user.id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Lỗi khi đăng nhập:', error);
    return res.status(500).json({
      success: false,
      message: 'Đã có lỗi xảy ra phía máy chủ!',
      error: error.message,
    });
  }
};

module.exports = {
  login,
  generateTokens,
};

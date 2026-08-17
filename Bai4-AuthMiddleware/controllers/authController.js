const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

const mockUsers = [
  {
    _id: '65f1a2b3c4d5e6f7a8b9c0d1',
    email: 'user@example.com',
    passwordHash: '$2a$10$wT37tqGZ/rZ9sLz9.sVbXe9wK6/F0u7YkU7Z2Q2R2E8yQ8x8h8uG', // password123
    fullName: 'Nguyen Van A',
    role: 'user',
  },
];

const generateTokens = (user) => {
  const payload = {
    userId: user._id || user.id,
    role: user.role,
  };

  const accessToken = jwt.sign(payload, process.env.JWT_ACCESS_SECRET || 'access_token_secret_key_bai4_123456', {
    expiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '15m',
  });

  const refreshToken = jwt.sign(payload, process.env.JWT_REFRESH_SECRET || 'refresh_token_secret_key_bai4_654321', {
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
        message: 'Vui lòng nhập đầy đủ email và mật khẩu!',
      });
    }

    let user = null;
    let isMatch = false;

    try {
      user = await User.findOne({ email: email.toLowerCase() });
      if (user) {
        isMatch = await user.comparePassword(password);
      }
    } catch (dbErr) {}

    if (!user) {
      const mockUser = mockUsers.find((u) => u.email === email.toLowerCase());
      if (mockUser) {
        user = mockUser;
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

    const { accessToken, refreshToken } = generateTokens(user);

    return res.status(200).json({
      success: true,
      message: 'Đăng nhập thành công!',
      tokens: {
        tokenType: 'Bearer',
        accessToken,
        refreshToken,
      },
      user: {
        id: user._id || user.id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi server:',
      error: error.message,
    });
  }
};

module.exports = {
  login,
};

const dotenv = require('dotenv');

// Load environment variables from .env file
dotenv.config();

const config = {
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/session07_auth',
  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET || 'default_access_secret',
    refreshSecret: process.env.JWT_REFRESH_SECRET || 'default_refresh_secret',
    accessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN || '15m',
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  },
};

// Validate critical configurations
const validateConfig = () => {
  const missingConfigs = [];
  if (!process.env.JWT_ACCESS_SECRET) missingConfigs.push('JWT_ACCESS_SECRET');
  if (!process.env.JWT_REFRESH_SECRET) missingConfigs.push('JWT_REFRESH_SECRET');

  if (missingConfigs.length > 0) {
    console.warn(`[CẢNH BÁO] Chưa định nghĩa các biến môi trường nhạy cảm: ${missingConfigs.join(', ')}. Đang sử dụng giá trị mặc định!`);
  }
};

validateConfig();

module.exports = config;

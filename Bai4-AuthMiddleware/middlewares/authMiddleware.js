const jwt = require('jsonwebtoken');

/**
 * Middleware chốt chặn kiểm tra xác thực (Authentication Middleware)
 */
const verifyToken = (req, res, next) => {
  // 1. Lấy chuỗi Authorization từ Header
  const authHeader = req.headers['authorization'] || req.headers['Authorization'];

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      error: 'Unauthorized',
      message: 'Truy cập bị từ chối! Không tìm thấy Access Token trong header (Format: Bearer <token>).',
    });
  }

  // 2. Bóc tách lấy riêng đoạn Token phía sau chữ Bearer
  const token = authHeader.split(' ')[1];

  try {
    // 3. Xác thực chữ ký và thời gian sống của Token với Secret key
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET || 'access_token_secret_key_bai4_123456');

    // 4. Đơn giản giải mã dữ liệu và gắn thông tin người dùng vào object req
    req.user = decoded;

    // 5. Cho phép đi tiếp vào Controller xử lý chính
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized',
        message: 'Access Token đã hết hạn! Vui lòng đăng nhập lại hoặc làm mới token.',
      });
    }

    return res.status(401).json({
      success: false,
      error: 'Unauthorized',
      message: 'Access Token không hợp lệ hoặc đã bị chỉnh sửa!',
    });
  }
};

module.exports = {
  verifyToken,
};

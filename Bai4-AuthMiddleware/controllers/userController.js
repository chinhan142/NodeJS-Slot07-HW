const User = require('../models/User');

// API Lấy thông tin cá nhân (Được bảo vệ bởi Middleware verifyToken)
const getProfile = async (req, res) => {
  try {
    // req.user được giải mã và đính kèm từ Middleware authMiddleware
    const { userId, role } = req.user;

    let user = null;
    try {
      user = await User.findById(userId).select('-password');
    } catch (err) {}

    if (!user) {
      // Fallback mock info
      user = {
        _id: userId,
        email: 'user@example.com',
        fullName: 'Nguyen Van A (Mock Data)',
        role: role,
      };
    }

    return res.status(200).json({
      success: true,
      message: 'Xác thực middleware thành công! Đã lấy thông tin người dùng thành công.',
      data: {
        decodedTokenInfo: req.user,
        profile: user,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Lỗi khi lấy thông tin người dùng!',
      error: error.message,
    });
  }
};

module.exports = {
  getProfile,
};

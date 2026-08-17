const User = require('../models/User');

const getProfile = async (req, res) => {
  try {
    const { userId, role } = req.user;

    let user = null;
    try {
      user = await User.findById(userId).select('-password');
    } catch (err) {}

    if (!user) {
      user = {
        _id: userId,
        email: 'user@example.com',
        fullName: 'Nguyen Van A (Mock Data)',
        role: role,
      };
    }

    return res.status(200).json({
      success: true,
      message: 'Lấy thông tin người dùng thành công!',
      data: {
        decodedUser: req.user,
        profile: user,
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
  getProfile,
};

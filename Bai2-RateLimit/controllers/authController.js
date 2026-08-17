const login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'Vui lòng nhập đầy đủ email và mật khẩu!',
    });
  }

  // Giả lập đăng nhập thành công
  res.status(200).json({
    message: 'Đăng nhập thành công (Đã vượt qua chốt kiểm tra Rate Limit)!',
    user: {
      email,
    },
  });
};

module.exports = {
  login,
};

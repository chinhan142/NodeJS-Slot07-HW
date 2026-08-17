const express = require('express');
const config = require('./config/env');

const app = express();

app.use(express.json());

// Endpoint kiểm tra cấu hình biến môi trường đã nạp thành công
app.get('/api/config-check', (req, res) => {
  res.status(200).json({
    message: 'Nạp biến môi trường thành công!',
    config: {
      port: config.port,
      mongoUri: config.mongoUri,
      jwt: {
        accessSecret: '***HIDDEN*** (Đã bảo mật)',
        refreshSecret: '***HIDDEN*** (Đã bảo mật)',
        accessExpiresIn: config.jwt.accessExpiresIn,
        refreshExpiresIn: config.jwt.refreshExpiresIn,
      },
    },
  });
});

app.listen(config.port, () => {
  console.log(`[Bài 1] Server đang chạy thành công tại port: ${config.port}`);
  console.log(`[Cấu hình Mongo URI]: ${config.mongoUri}`);
  console.log(`[Cấu hình JWT Access Expires]: ${config.jwt.accessExpiresIn}`);
  console.log(`[Cấu hình JWT Refresh Expires]: ${config.jwt.refreshExpiresIn}`);
});

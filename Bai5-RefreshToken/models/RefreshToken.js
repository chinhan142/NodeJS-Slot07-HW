const mongoose = require('mongoose');

const refreshTokenSchema = new mongoose.Schema({
  token: {
    type: String,
    required: true,
    unique: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  expiryDate: {
    type: Date,
    required: true,
  },
  revoked: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true });

// Phương thức tĩnh kiểm tra token hết hạn
refreshTokenSchema.statics.verifyExpiration = (tokenDoc) => {
  return tokenDoc.expiryDate.getTime() < new Date().getTime();
};

module.exports = mongoose.model('RefreshToken', refreshTokenSchema);

// penjaga pintu yang memeriksa gelang //

const jwt = require('jsonwebtoken');
const db = require('../config/database');
const AppError = require('../utils/AppError');

function authenticate(req, res, next) {
  const [type, token] = (req.headers.authorization || '').split(' ');
  if (type !== 'Bearer' || !token) {
    throw new AppError(401, 'Silakan login terlebih dahulu');
  }

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    throw new AppError(401, 'Token tidak valid atau sudah kedaluwarsa');
  }

  const user = db.prepare('SELECT id, username FROM users WHERE id = ?').get(payload.id);
  if (!user) {
    throw new AppError(401, 'Pengguna tidak ditemukan');
  }

  req.user = user;
  next();
}

module.exports = authenticate;
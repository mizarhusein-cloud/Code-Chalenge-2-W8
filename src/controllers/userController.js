// menampilkan profil, tanpa email dan password karena profil ini terbuka untuk umum //

const db = require('../config/database');
const AppError = require('../utils/AppError');

function getUserById(req, res) {
  const user = db
    .prepare('SELECT id, username, created_at FROM users WHERE id = ?')
    .get(req.params.id);
  if (!user) {
    throw new AppError(404, 'Pengguna tidak ditemukan');
  }
  res.json({ data: user });
}

module.exports = { getUserById };
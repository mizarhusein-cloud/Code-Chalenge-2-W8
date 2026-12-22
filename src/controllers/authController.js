// koki yang mengerjakan daftar dan login //

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/database');
const AppError = require('../utils/AppError');
const createId = require('../utils/createId');
const { requireText, requireEmail } = require('../utils/validate');

const MIN_PASSWORD_LENGTH = 8;

async function register(req, res) {
  const body = req.body || {};
  const username = requireText(body.username, 'username');
  const email = requireEmail(body.email);
  requireText(body.password, 'password');
  if (body.password.length < MIN_PASSWORD_LENGTH) {
    throw new AppError(400, `password minimal ${MIN_PASSWORD_LENGTH} karakter`);
  }

  const passwordHash = await bcrypt.hash(body.password, 10);

  const existing = db
    .prepare('SELECT id FROM users WHERE email = ? OR username = ?')
    .get(email, username);
  if (existing) {
    throw new AppError(400, 'Email atau username sudah dipakai');
  }

  const user = {
    id: createId('users', 'U'),
    username,
    email,
    created_at: new Date().toISOString(),
  };
  db.prepare(
    'INSERT INTO users (id, username, email, password_hash, created_at) VALUES (?, ?, ?, ?, ?)'
  ).run(user.id, user.username, user.email, passwordHash, user.created_at);

  res.status(201).json({ message: 'Registrasi berhasil', data: user });
}

async function login(req, res) {
  const body = req.body || {};
  const email = requireEmail(body.email);
  requireText(body.password, 'password');

  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  const isMatch = user && (await bcrypt.compare(body.password, user.password_hash));
  if (!isMatch) {
    throw new AppError(401, 'Email atau password salah');
  }

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });
  res.json({ message: 'Login berhasil', token });
}

module.exports = { register, login };

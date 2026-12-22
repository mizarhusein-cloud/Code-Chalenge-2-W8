// satpam yang memeriksa isian kosong dan format email //

const AppError = require('./AppError');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function requireText(value, fieldName) {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new AppError(400, `${fieldName} wajib diisi`);
  }
  return value.trim();
}

function requireEmail(value) {
  const email = requireText(value, 'email').toLowerCase();
  if (!EMAIL_PATTERN.test(email)) {
    throw new AppError(400, 'Format email tidak valid');
  }
  return email;
}

module.exports = { requireText, requireEmail };

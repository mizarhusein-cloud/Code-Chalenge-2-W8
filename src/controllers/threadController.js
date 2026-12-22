// koki khusus thread //

const db = require('../config/database'); // lemari data
const AppError = require('../utils/AppError'); // kartu "ada masalah"
const createId = require('../utils/createId'); // pemberi nomor urut
const { requireText } = require('../utils/validate'); // pemeriksa isian kosong

// Perintah dasar: ambil thread beserta nama penulisnya
const SELECT_THREADS = `
  SELECT threads.*, users.username
  FROM threads
  JOIN users ON users.id = threads.user_id
`;

// Mencari satu thread berdasarkan id
function findThread(id) {
  const thread = db.prepare(`${SELECT_THREADS} WHERE threads.id = ?`).get(id); // get = ambil satu
  if (!thread) {
    throw new AppError(404, 'Thread tidak ditemukan'); // 404 = tidak ada
  }
  return thread;
}

// Mencari thread, sekaligus memastikan pemiliknya benar
function findOwnThread(id, userId) {
  const thread = findThread(id);
  if (thread.user_id !== userId) { // !== artinya "tidak sama dengan"
    throw new AppError(403, 'Kamu hanya boleh mengubah atau menghapus thread milikmu sendiri'); // 403 = dilarang
  }
  return thread;
}

// POST /api/threads: membuat thread baru
function createThread(req, res) {
  const body = req.body || {}; // isi kiriman dari pengguna
  const title = requireText(body.title, 'title'); // judul wajib diisi
  const content = requireText(body.content, 'content'); // isi wajib diisi

  const id = createId('threads', 'T'); // contoh: T001
  const now = new Date().toISOString(); // waktu sekarang
  db.prepare(
    'INSERT INTO threads (id, user_id, title, content, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(id, req.user.id, title, content, now, now); // tanda ? diisi berurutan oleh nilai ini

  res.status(201).json({ message: 'Thread berhasil dibuat', data: findThread(id) }); // 201 = berhasil dibuat
}

// GET /api/threads: melihat semua thread, yang terbaru di atas
function getAllThreads(req, res) {
  const threads = db.prepare(`${SELECT_THREADS} ORDER BY threads.created_at DESC`).all(); // all = ambil semua
  res.json({ data: threads });
}

// GET /api/threads/my-threads: melihat thread milik sendiri
function getMyThreads(req, res) {
  const threads = db
    .prepare(`${SELECT_THREADS} WHERE threads.user_id = ? ORDER BY threads.created_at DESC`)
    .all(req.user.id); // req.user = orang yang sedang login
  res.json({ data: threads });
}

// GET /api/threads/:id: melihat satu thread
function getThreadById(req, res) {
  res.json({ data: findThread(req.params.id) }); // req.params.id = id dari alamat
}

// PUT /api/threads/:id: mengubah thread milik sendiri
function updateThread(req, res) {
  const { id } = findOwnThread(req.params.id, req.user.id); // cek pemiliknya dulu
  const body = req.body || {};
  const title = requireText(body.title, 'title');
  const content = requireText(body.content, 'content');

  db.prepare('UPDATE threads SET title = ?, content = ?, updated_at = ? WHERE id = ?').run(
    title, // judul baru
    content, // isi baru
    new Date().toISOString(), // waktu diubah
    id // thread yang diubah
  );
  res.json({ message: 'Thread berhasil diubah', data: findThread(id) });
}

// DELETE /api/threads/:id: menghapus thread milik sendiri
function deleteThread(req, res) {
  const { id } = findOwnThread(req.params.id, req.user.id); // cek pemiliknya dulu
  db.prepare('DELETE FROM threads WHERE id = ?').run(id); // hapus dari lemari
  res.json({ message: 'Thread berhasil dihapus' });
}

// Mendaftarkan semua fungsi supaya bisa dipakai file lain
module.exports = {
  createThread,
  getAllThreads,
  getMyThreads,
  getThreadById,
  updateThread,
  deleteThread,
};
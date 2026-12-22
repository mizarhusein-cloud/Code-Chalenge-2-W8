const express = require('express'); // alat pembuat server
const authenticate = require('../middlewares/authenticate'); // penjaga pintu
const threads = require('../controllers/threadController'); // koki khusus thread

const router = express.Router(); // papan penunjuk jalan

// Kalau ada "authenticate" di tengah, pengunjung harus login dulu
router.post('/', authenticate, threads.createThread); // membuat thread
router.get('/', threads.getAllThreads); // melihat semua thread
// my-threads harus di atas /:id supaya tidak dianggap sebagai id
router.get('/my-threads', authenticate, threads.getMyThreads); // melihat thread sendiri
router.get('/:id', threads.getThreadById); // melihat satu thread
router.put('/:id', authenticate, threads.updateThread); // mengubah thread
router.delete('/:id', authenticate, threads.deleteThread); // menghapus thread

module.exports = router; // supaya bisa dipakai di app.js
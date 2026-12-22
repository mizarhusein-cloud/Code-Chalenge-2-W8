// petugas yang menjawab dengan sopan kalau ada masalah //

function notFound(req, res,) {
    res.status(404).json({ message: 'Maaf, halaman ini tidak ditemukan.' });
}

function errorHandler(err, req, res, next) {
    const status = err.status || 500;
    if (status === 500) {
        console.error(err);
        return res.status(500).json({ message: 'Maaf, terjadi masalah di server.' });
    }
    res.status(status).json({ message: err.message });
}

module.exports = { notFound, errorHandler };

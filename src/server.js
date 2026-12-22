//Artinya: baca catatan rahasia, lalu buka restoran di pintu nomor 3000.//

require('dotenv').config();    // Baris dotenv harus tetap paling atas, karena lemari perlu membaca nama filenya dari .env //
require('./config/database');

const app = require('./app');    // menyiapkan lemari sebelum restoran buka //

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server hidup di http://localhost:${PORT}`);
});

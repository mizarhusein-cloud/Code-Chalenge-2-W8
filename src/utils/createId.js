const db = require('../config/database');

// Membuat id berurutan seperti U001 (users) atau T001 (threads)
function createId(table, prefix) {
  const row = db
    .prepare(`SELECT MAX(CAST(SUBSTR(id, 2) AS INTEGER)) AS last FROM ${table}`)
    .get();
  const next = (row.last || 0) + 1;
  return prefix + String(next).padStart(3, '0');
}

module.exports = createId;

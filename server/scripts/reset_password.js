const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const path = require('path');

const userId = process.argv[2];
const newPassword = process.argv[3];
if (!userId || !newPassword) {
  console.error('Usage: node reset_password.js <userId> <newPassword>');
  process.exit(1);
}

const dbPath = path.resolve(__dirname, '..', 'autoaid.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) return console.error('DB open error:', err.message);
});

bcrypt.hash(newPassword, 10, (err, hash) => {
  if (err) return console.error('Hash error:', err.message);
  db.run('UPDATE users SET password = ? WHERE id = ?', [hash, userId], function(err) {
    if (err) {
      console.error('Update error:', err.message);
      process.exit(1);
    }
    if (this.changes === 0) {
      console.error('No user updated (check userId)');
      process.exit(1);
    }
    console.log(`Password for user id ${userId} updated.`);
    db.close();
  });
});

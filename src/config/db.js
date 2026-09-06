const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = process.env.DATABASE_PATH || path.join(__dirname, '../../database.db');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Failed to connect to the database:', err.message);
  } else {
    console.log('Connected to the SQLite database at', dbPath);
    // Enable Pragmas
    db.serialize(() => {
      db.run('PRAGMA foreign_keys = ON;', (pragmaErr) => {
        if (pragmaErr) console.error('Failed to enable foreign keys:', pragmaErr.message);
      });
      db.run('PRAGMA journal_mode = WAL;', (pragmaErr) => {
        if (pragmaErr) console.error('Failed to set journal mode to WAL:', pragmaErr.message);
      });
      db.run('PRAGMA synchronous = NORMAL;', (pragmaErr) => {
        if (pragmaErr) console.error('Failed to set synchronous mode to NORMAL:', pragmaErr.message);
      });
    });
  }
});

// Promisify database operations
const query = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) return reject(err);
      resolve(rows);
    });
  });
};

const get = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) return reject(err);
      resolve(row);
    });
  });
};

const run = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) return reject(err);
      resolve({ lastID: this.lastID, changes: this.changes });
    });
  });
};

const exec = (sql) => {
  return new Promise((resolve, reject) => {
    db.exec(sql, (err) => {
      if (err) return reject(err);
      resolve();
    });
  });
};

module.exports = {
  db,
  query,
  get,
  run,
  exec
};

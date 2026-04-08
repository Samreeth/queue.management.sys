const path = require("path");
const sqlite3 = require("sqlite3").verbose();

const dbPath = path.join(__dirname, "queue.db");
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error("Failed to connect to SQLite database:", err.message);
  }
});

const initDb = () => {
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS tokens (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      token_number INTEGER NOT NULL UNIQUE,
      status TEXT NOT NULL CHECK(status IN ('waiting', 'serving', 'completed')),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  db.run(createTableQuery, (err) => {
    if (err) {
      console.error("Failed to initialize tokens table:", err.message);
    }
  });
};

module.exports = { db, initDb };

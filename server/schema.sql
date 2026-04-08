CREATE TABLE IF NOT EXISTS tokens (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  token_number INTEGER NOT NULL UNIQUE,
  status TEXT NOT NULL CHECK(status IN ('waiting', 'serving', 'completed')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

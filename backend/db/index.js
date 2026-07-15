// db/index.js
// Local SQLite database — a single file on disk, no external DB server needed.
const path = require("path");
const Database = require("better-sqlite3");

const DB_PATH = path.join(__dirname, "outfitoracle.db");
const db = new Database(DB_PATH);

db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

// --- Schema (equivalent to the Mongoose schemas in the original spec) ---

db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL,
  createdAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS wardrobe_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  userId INTEGER NOT NULL,
  name TEXT NOT NULL,
  type TEXT NOT NULL,       -- shirt, pants, shoes, etc.
  color TEXT NOT NULL,
  season TEXT NOT NULL,     -- summer, winter, all
  occasion TEXT DEFAULT 'neutral', -- formal, casual, neutral (used by outfit generator)
  imageUrl TEXT,
  createdAt TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS favorites (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  userId INTEGER NOT NULL,
  outfitData TEXT NOT NULL, -- JSON blob: { top, bottom, shoes, description }
  createdAt TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);
`);

module.exports = db;

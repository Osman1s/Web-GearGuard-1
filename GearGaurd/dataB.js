const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./gearguard.db");

db.serialize(() => {
    db.run(`
    CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      status TEXT DEFAULT 'Available',
      health INTEGER DEFAULT 100
    )
  `);

    db.run(`
    CREATE TABLE IF NOT EXISTS rentals (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_name TEXT,
      item_id INTEGER,
      checkout_date TEXT,
      return_date TEXT,
      fine INTEGER DEFAULT 0,
      FOREIGN KEY (item_id) REFERENCES items(id)
    )
  `);
});

module.exports = db;

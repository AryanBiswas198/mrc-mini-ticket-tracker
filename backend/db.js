// import sqlite3 from "sqlite3";
// import { open } from "sqlite";

// const dbPromise = open({
//   filename: "./mrc.db",
//     // filename: path.resolve("mrc.db"),
//   driver: sqlite3.Database
// });

// export async function initDB() {
//   const db = await dbPromise;

//   // Create users table
//   await db.exec(`
//     CREATE TABLE IF NOT EXISTS users (
//       id INTEGER PRIMARY KEY AUTOINCREMENT,
//       email TEXT UNIQUE,
//       role TEXT
//     )
//   `);

//   // Create tickets table
//   await db.exec(`
//     CREATE TABLE IF NOT EXISTS tickets (
//       id INTEGER PRIMARY KEY AUTOINCREMENT,
//       ticket_id TEXT,
//       customer_user_id INTEGER,
//       subject TEXT,
//       priority TEXT,
//       status TEXT,
//       created_at TEXT,
//       FOREIGN KEY (customer_user_id) REFERENCES users(id)
//     )
//   `);

//   // Seed users
//   const seedUsers = [
//     ["admin@demo.com", "admin"],
//     ["a@demo.com", "customer"],
//     ["b@demo.com", "customer"]
//   ];

//   for (const [email, role] of seedUsers) {
//     await db.run(
//       "INSERT OR IGNORE INTO users (email, role) VALUES (?, ?)",
//       [email, role]
//     );
//   }

//   console.log("✅ Database initialized.");
// }

// export default dbPromise;


import sqlite3 from "sqlite3";
import { open } from "sqlite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Always point to the same absolute file
const dbPath = path.resolve(process.cwd(), "mrc.db");

const dbPromise = open({
  filename: dbPath,
  driver: sqlite3.Database
});

export async function initDB() {
  const db = await dbPromise;

  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE,
      role TEXT
    )
  `);

  await db.exec(`
    CREATE TABLE IF NOT EXISTS tickets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ticket_id TEXT,
      customer_user_id INTEGER,
      subject TEXT,
      priority TEXT,
      status TEXT,
      created_at TEXT,
      FOREIGN KEY (customer_user_id) REFERENCES users(id)
    )
  `);

  const seedUsers = [
    ["admin@demo.com", "admin"],
    ["a@demo.com", "customer"],
    ["b@demo.com", "customer"]
  ];

  for (const [email, role] of seedUsers) {
    await db.run(
      "INSERT OR IGNORE INTO users (email, role) VALUES (?, ?)",
      [email, role]
    );
  }

  console.log(`✅ Database initialized at: ${dbPath}`);
}

export default dbPromise;

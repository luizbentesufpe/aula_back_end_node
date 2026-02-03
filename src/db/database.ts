import sqlite3 from 'sqlite3';
import { Book } from '../model/Book';

const DB_PATH = './books.db';

const db = new sqlite3.Database(DB_PATH);

// Inicializa a tabela
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS books (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      author TEXT NOT NULL,
      year INTEGER NOT NULL,
      photo TEXT
    )
  `);
});

export default db;
export { Book };

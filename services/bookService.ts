import db from '../db/database';
import { Book } from '../model/Book';

export const createBook = (book: Omit<Book, 'id'>): Promise<Book> => {
  return new Promise((resolve, reject) => {
    db.run(
      'INSERT INTO books (title, author, year, photo) VALUES (?, ?, ?, ?)',
      [book.title, book.author, book.year, book.photo],
      function (err) {
        if (err) reject(err);
        else {
          db.get('SELECT * FROM books WHERE id = ?', [this.lastID], (err: Error | null, row: Book | undefined) => {
            if (err || !row) reject(err || new Error('Book not found'));
            else resolve(row as Book);
          });
        }
      }
    );
  });
};

export const getAllBooks = (): Promise<Book[]> => {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM books ORDER BY year DESC', (err, rows: Book[]) => {
      if (err) reject(err);
      else resolve(rows as Book[]);
    });
  });
};

export const getBookById = (id: number): Promise<Book | null> => {
  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM books WHERE id = ?', [id], (err, row: Book | undefined) => {
      if (err) reject(err);
      else resolve(row as Book || null);
    });
  });
};

export const updateBook = (id: number, book: Partial<Omit<Book, 'id'>>): Promise<Book | null> => {
  return new Promise((resolve, reject) => {
    const fields = Object.keys(book).join(' = ?, ') + ' = ?';
    const values = Object.values(book).concat(id);
    db.run(`UPDATE books SET ${fields} WHERE id = ?`, values, function (err) {
      if (err) reject(err);
      else if (this.changes === 0) resolve(null);
      else getBookById(id).then(resolve).catch(reject);
    });
  });
};

export const deleteBook = (id: number): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    db.run('DELETE FROM books WHERE id = ?', [id], function (err) {
      if (err) reject(err);
      else resolve(this.changes! > 0);
    });
  });
};

const path = require('path');
const fs = require('fs');
const Database = require('better-sqlite3');

const DB_DIR = path.join(__dirname, '..', '..', 'data');
const DB_PATH = process.env.DB_PATH || path.join(DB_DIR, 'livros.db');

fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });

const db = new Database(DB_PATH);

const LIVROS_INICIAIS = [
  { titulo: 'Harry Potter e a Pedra Filosofal', autor: 'J. K. Rowling', ano: 1997, genero: 'Fantasia' },
  { titulo: 'O Hobbit', autor: 'J. R. R. Tolkien', ano: 1937, genero: 'Fantasia' },
  { titulo: 'Dom Casmurro', autor: 'Machado de Assis', ano: 1899, genero: 'Romance' },
];

function inicializarBanco() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS livros (
      id     INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT    NOT NULL,
      autor  TEXT    NOT NULL,
      ano    INTEGER NOT NULL,
      genero TEXT    NOT NULL
    );
    CREATE TABLE IF NOT EXISTS configuracao (
      chave TEXT PRIMARY KEY,
      valor TEXT NOT NULL
    );
  `);

  // A carga inicial roda uma única vez: o registro em "configuracao" impede
  // que os livros sejam inseridos de novo ao reiniciar o servidor (mesmo que
  // algum deles tenha sido excluído depois).
  const jaPopulado = db
    .prepare("SELECT 1 FROM configuracao WHERE chave = 'seed_executado'")
    .get();

  if (!jaPopulado) {
    const inserir = db.prepare(
      'INSERT INTO livros (titulo, autor, ano, genero) VALUES (@titulo, @autor, @ano, @genero)'
    );
    const existe = db.prepare('SELECT 1 FROM livros WHERE titulo = ? AND autor = ?');

    const carregar = db.transaction(() => {
      for (const livro of LIVROS_INICIAIS) {
        if (!existe.get(livro.titulo, livro.autor)) inserir.run(livro);
      }
      db.prepare("INSERT INTO configuracao (chave, valor) VALUES ('seed_executado', '1')").run();
    });
    carregar();
  }
}

module.exports = { db, inicializarBanco };

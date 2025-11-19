import { type SQLiteDatabase } from "expo-sqlite";
export async function initializeDatabase(database: SQLiteDatabase) {
  console.log("Criando / validando tabelas...");

  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS perfil (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      senha_hash TEXT NOT NULL,
      datanascimento TEXT NOT NULL,
      telefone TEXT NOT NULL,
      cpf TEXT UNIQUE NOT NULL
    );
  `);

  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS motoristas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      senha TEXT NOT NULL,
      datanascimento TEXT NOT NULL,
      telefone TEXT NOT NULL,
      cpf TEXT UNIQUE NOT NULL,
      cnh TEXT UNIQUE NOT NULL
    );
  `);

  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS solicitacoes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      endereco TEXT NOT NULL,
      peso TEXT,
      largura TEXT NOT NULL,
      altura TEXT NOT NULL,
      motoristaId INTEGER,
      status TEXT NOT NULL DEFAULT 'aberta',
      created_at TEXT NOT NULL,
      FOREIGN KEY (motoristaId) REFERENCES motoristas(id)
    );
  `);

  console.log("✅ Tabelas OK!");
}

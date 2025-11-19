// src/database/db.ts
import * as SQLite from "expo-sqlite";

export const db = SQLite.openDatabaseSync("perfil.db");

// Prepare a tabela na inicialização do app
db.execSync(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS perfil (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    senha_hash TEXT NOT NULL,
    datanascimento TEXT NOT NULL,
    telefone TEXT NOT NULL,
    cpf TEXT NOT NULL UNIQUE
  );
`);

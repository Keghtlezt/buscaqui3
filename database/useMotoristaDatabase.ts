import * as SQLite from "expo-sqlite";

export type Motorista = {
  id?: number;
  name: string;
  email: string;
  senha: string;
  datanascimento: string;
  telefone: string;
  cpf: string;
  cnh: string;
};

let db: SQLite.SQLiteDatabase | null = null;

async function getDB() {
  if (!db) {
    db = await SQLite.openDatabaseAsync("perfil.db");

    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS motoristas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        senha TEXT NOT NULL,
        datanascimento TEXT NOT NULL,
        telefone TEXT NOT NULL,
        cpf TEXT NOT NULL UNIQUE,
        cnh TEXT NOT NULL
      );
    `);
  }
  return db;
}

export function useMotoristaDatabase() {
  async function createMotorista(motorista: Motorista) {
    const db = await getDB();

    try {
      const { name, email, senha, datanascimento, telefone, cpf, cnh } = motorista;

      await db.runAsync(
        `INSERT INTO motoristas (name, email, senha, datanascimento, telefone, cpf, cnh)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [name, email, senha, datanascimento, telefone, cpf, cnh]
      );

      return true;
    } catch (error: any) {
      if (error.message?.includes("UNIQUE constraint failed: motoristas.cpf")) {
        throw new Error("CPF já cadastrado");
      }
      if (error.message?.includes("UNIQUE constraint failed: motoristas.email")) {
        throw new Error("Email já cadastrado");
      }

      throw new Error("Erro ao criar motorista");
    }
  }

  async function getAllMotoristas(): Promise<Motorista[]> {
    const db = await getDB();
    return await db.getAllAsync<Motorista>("SELECT * FROM motoristas");
  }

  async function getMotoristaById(id: number) {
    const db = await getDB();
    return await db.getFirstAsync<Motorista>(
      "SELECT * FROM motoristas WHERE id = ?",
      [id]
    );
  }

  async function deleteMotorista(id: number) {
    const db = await getDB();
    await db.runAsync("DELETE FROM motoristas WHERE id = ?", [id]);
  }

  return {
    createMotorista,
    getAllMotoristas,
    getMotoristaById,
    deleteMotorista
  };
}

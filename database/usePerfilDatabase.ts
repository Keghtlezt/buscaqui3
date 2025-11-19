import AsyncStorage from '@react-native-async-storage/async-storage';
import bcrypt from "bcryptjs";
import { openDatabaseAsync } from "expo-sqlite";

bcrypt.setRandomFallback((len: number): number[] => {
  const arr: number[] = [];
  for (let i = 0; i < len; i++) {
    arr.push(Math.floor(Math.random() * 256));
  }
  return arr;
});

export type PerfilDatabase = {
  id: number;
  name: string;
  email: string;
  senha_hash: string;
  datanascimento: string;
  telefone: string;
  cpf: string;
};

type PerfilCreateData = Omit<PerfilDatabase, "id" | "senha_hash"> & {
  senha: string;
  senhanovamente: string;
};

let db: any = null;

async function getDB() {
  if (!db) {
    db = await openDatabaseAsync("perfil.db");

    await db.execAsync(`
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
  }
  return db;
}



export function usePerfilDatabase() {
  const saltRounds = 10;

  async function existsByCPF(cpf: string) {
    const db = await getDB();
    return (await db.getFirstAsync(
      "SELECT id FROM perfil WHERE cpf = ?",
      [cpf]
    )) as { id: number } | null;
  }

  async function existsByEmail(email: string) {
    const db = await getDB();
    return (await db.getFirstAsync(
      "SELECT id FROM perfil WHERE email = ?",
      [email]
    )) as { id: number } | null;
  }

  async function create(data: PerfilCreateData) {
    const db = await getDB();

    if (data.senha !== data.senhanovamente) {
      throw new Error("As senhas não coincidem");
    }

    if (await existsByCPF(data.cpf)) {
      throw new Error("CPF já cadastrado");
    }

    if (await existsByEmail(data.email)) {
      throw new Error("E-mail já cadastrado");
    }

    const salt = bcrypt.genSaltSync(saltRounds);
    const senhaHash = bcrypt.hashSync(data.senha, salt);

    const stmt = await db.prepareAsync(`
      INSERT INTO perfil (name, email, senha_hash, datanascimento, telefone, cpf)
      VALUES ($name, $email, $senha_hash, $datanascimento, $telefone, $cpf)
    `);

    try {
      const result = await stmt.executeAsync({
        $name: data.name,
        $email: data.email,
        $senha_hash: senhaHash,
        $datanascimento: data.datanascimento,
        $telefone: data.telefone,
        $cpf: data.cpf
      });

      return { insertedRowId: Number(result.lastInsertRowId) };

    } catch (e: any) {
      const msg = String(e?.message ?? e);

      if (msg.includes("UNIQUE constraint failed")) {
        if (msg.includes("perfil.cpf")) throw new Error("CPF já cadastrado");
        if (msg.includes("perfil.email")) throw new Error("E-mail já cadastrado");
      }

      throw e;

    } finally {
      await stmt.finalizeAsync();
    }
  }

  async function login(email: string, senha: string) {
    const db = await getDB();

    const row = (await db.getFirstAsync(
      "SELECT * FROM perfil WHERE email = ?",
      [email]
    )) as PerfilDatabase | null;

    if (!row) throw new Error("Usuário não encontrado");

    const ok = bcrypt.compareSync(senha, row.senha_hash);
    if (!ok) throw new Error("Senha incorreta");

    const { senha_hash, ...safe } = row;

    await AsyncStorage.setItem("@perfil_logado", JSON.stringify(safe));

    return safe;
  }

  async function getPerfilLogado() {
    const json = await AsyncStorage.getItem("@perfil_logado");
    return json ? JSON.parse(json) : null;
  }

  async function logout() {
    await AsyncStorage.removeItem("@perfil_logado");
  }

  // ✅ BUSCA POR NOME
  async function searchByName(name: string) {
    const db = await getDB();
    return (await db.getAllAsync(
      "SELECT * FROM perfil WHERE name LIKE ?",
      [`%${name}%`]
    )) as PerfilDatabase[];
  }

  // ✅ UPDATE
  async function update(data: PerfilDatabase) {
    const db = await getDB();

    const stmt = await db.prepareAsync(`
      UPDATE perfil
      SET name=$name, email=$email, datanascimento=$datanascimento,
          telefone=$telefone, cpf=$cpf
      WHERE id=$id
    `);

    try {
      await stmt.executeAsync({
        $id: data.id,
        $name: data.name,
        $email: data.email,
        $datanascimento: data.datanascimento,
        $telefone: data.telefone,
        $cpf: data.cpf
      });

      const { senha_hash, ...safe } = data;
      await AsyncStorage.setItem("@perfil_logado", JSON.stringify(safe));

    } finally {
      await stmt.finalizeAsync();
    }
  }

  // ✅ DELETE
  async function remove(id: number) {
    const db = await getDB();
    await db.runAsync("DELETE FROM perfil WHERE id = ?", [id]);
    await logout();
  }

  // ✅ GET ONE
  async function show(id: number) {
    const db = await getDB();
    return (await db.getFirstAsync(
      "SELECT * FROM perfil WHERE id = ?",
      [id]
    )) as PerfilDatabase | null;
  }

  // ✅ LIST ALL
  async function listAll() {
    const db = await getDB();
    return (await db.getAllAsync("SELECT * FROM perfil")) as PerfilDatabase[];
  }
  
  return {
    create,
    existsByCPF,
    existsByEmail,
    searchByName,
    update,
    remove,
    show,
    login,
    getPerfilLogado,
    logout,
    listAll
  };
}

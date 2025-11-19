// src/database/useSolicitacaoDatabase.ts
import * as SQLite from "expo-sqlite";

export type Solicitacao = {
  id?: number;
  endereco: string;
  peso?: string | null;
  largura: string;
  altura: string;
  motoristaId?: number | null;
  status: "aberta" | "atribuida" | "concluida";
  created_at?: string;
};

export function useSolicitacoesDatabase() {
  const db = SQLite.openDatabaseSync("perfil.db");

  db.execSync(`
    CREATE TABLE IF NOT EXISTS solicitacoes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      endereco TEXT NOT NULL,
      peso TEXT,
      largura TEXT NOT NULL,
      altura TEXT NOT NULL,
      motoristaId INTEGER,
      status TEXT NOT NULL DEFAULT 'aberta',
      created_at TEXT NOT NULL
    );
  `);

  async function createSolicitacao(s: Solicitacao) {
    try {
      const now = new Date().toISOString();
      await db.runAsync(
        `INSERT INTO solicitacoes (endereco, peso, largura, altura, motoristaId, status, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          s.endereco,
          s.peso ?? null,
          s.largura,
          s.altura,
          s.motoristaId ?? null,
          s.status ?? "aberta",
          now,
        ]
      );
      return true;
    } catch (error) {
      console.error("Erro ao criar solicitacao:", error);
      throw error;
    }
  }

  async function listSolicitacoesByMotorista(motoristaId: number): Promise<Solicitacao[]> {
    try {
      return await db.getAllAsync<Solicitacao>(
        `SELECT * FROM solicitacoes WHERE motoristaId = ? ORDER BY created_at DESC`,
        [motoristaId]
      );
    } catch (error) {
      console.error("Erro ao listar solicitacoes por motorista:", error);
      return [];
    }
  }

  async function listAllSolicitacoes(): Promise<Solicitacao[]> {
    try {
      return await db.getAllAsync<Solicitacao>(`SELECT * FROM solicitacoes ORDER BY created_at DESC`);
    } catch (error) {
      console.error("Erro ao listar todas solicitacoes:", error);
      return [];
    }
  }

  async function listSolicitacoesAbertas(): Promise<Solicitacao[]> {
    try {
      return await db.getAllAsync<Solicitacao>(
        `SELECT * FROM solicitacoes WHERE status='aberta' ORDER BY created_at DESC`
      );
    } catch (error) {
      console.error("Erro ao listar solicitacoes abertas:", error);
      return [];
    }
  }

  async function assignSolicitacaoToMotorista(solicitacaoId: number, motoristaId: number) {
    try {
      await db.runAsync(
        `UPDATE solicitacoes SET motoristaId=?, status='atribuida' WHERE id=?`,
        [motoristaId, solicitacaoId]
      );
      return true;
    } catch (error) {
      console.error("Erro ao atribuir solicitacao:", error);
      return false;
    }
  }

  return {
    createSolicitacao,
    listSolicitacoesByMotorista,
    listAllSolicitacoes,
    listSolicitacoesAbertas,
    assignSolicitacaoToMotorista,
  };
}

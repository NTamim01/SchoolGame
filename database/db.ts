import { PGlite } from "@electric-sql/pglite";
import { Pool } from "pg";
import { readFileSync, mkdirSync } from "node:fs";
export async function connect(memory = false) {
  const url = memory ? undefined : process.env.DATABASE_URL;
  if (!url && !memory) mkdirSync("storage", { recursive: true });
  const local = url
    ? null
    : await PGlite.create(memory ? "memory://" : "storage/demo");
  const pool = local ? null : new Pool({ connectionString: url });
  async function query(sql: string, params: unknown[] = []) {
    return local
      ? (await local.query<Record<string, any>>(sql, params)).rows
      : (await pool!.query(sql, params)).rows;
  }
  return {
    query,
    close: () => (local ? local.close() : pool!.end()),
    migrate: async () => {
      const sql = readFileSync("database/001.sql", "utf8");
      if (local) await local.exec(sql);
      else await pool!.query(sql);
    },
  };
}

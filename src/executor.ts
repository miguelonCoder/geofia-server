import { Pool } from "pg";

export class Executor {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      connectionString: process.env.DB_CONNECTION_STRING, // URL de conexión completa
      ssl: { rejectUnauthorized: false },        // Supabase exige SSL
    });
  }

  async execute(sql: string) {
    console.log(sql)
    try {
      const client = await this.pool.connect();
      const result = await client.query(sql);
      client.release();

      return result.rows; // devuelve array de objetos
    } catch (err: any) {
      console.error("❌ Error ejecutando SQL:", err.message);
      throw err;
    }
  }
}
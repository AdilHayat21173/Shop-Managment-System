import { Pool } from "pg";

declare global {
  var wholesaleDbPool: Pool | undefined;
}

export function getDb(): Pool {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not configured");
  }

  if (!global.wholesaleDbPool) {
    global.wholesaleDbPool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });
  }

  return global.wholesaleDbPool;
}

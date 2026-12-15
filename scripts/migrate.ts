import fs from "node:fs/promises";
import path from "node:path";
import { getDb } from "../src/lib/db";

async function migrate() {
  const db = getDb();
  await db.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      name TEXT PRIMARY KEY,
      applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);

  const migrationsDirectory = path.join(process.cwd(), "db", "migrations");
  const files = (await fs.readdir(migrationsDirectory))
    .filter((file) => file.endsWith(".sql"))
    .sort();

  for (const file of files) {
    const alreadyApplied = await db.query(
      "SELECT 1 FROM schema_migrations WHERE name = $1",
      [file]
    );
    if (alreadyApplied.rowCount) continue;

    const sql = await fs.readFile(path.join(migrationsDirectory, file), "utf8");
    await db.query("BEGIN");
    try {
      await db.query(sql);
      await db.query(
        "INSERT INTO schema_migrations (name) VALUES ($1)",
        [file]
      );
      await db.query("COMMIT");
      console.log(`Applied ${file}`);
    } catch (error) {
      await db.query("ROLLBACK");
      throw error;
    }
  }

  await db.end();
}

migrate().catch((error) => {
  console.error(error);
  process.exit(1);
});

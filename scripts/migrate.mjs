// Applies src/db/schema.sql to the Neon database using the unpooled connection.
// Usage: npm run db:migrate  (loads .env when present)
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const { Pool } = pg;

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const connectionString =
  process.env.NEON_CONNECTION_STRING_UNPOOLED ??
  process.env.NEON_CONNECTION_STRING_POOLED;

if (!connectionString) {
  console.error(
    "Missing NEON_CONNECTION_STRING_UNPOOLED (or NEON_CONNECTION_STRING_POOLED). Set them in .env first.",
  );
  process.exit(1);
}

const sql = await readFile(join(root, "src", "db", "schema.sql"), "utf8");
const pool = new Pool({ connectionString, max: 1 });

try {
  await pool.query(sql);
  const tables = await pool.query(
    "select table_name from information_schema.tables where table_schema = 'public' order by table_name",
  );
  console.log(
    "Neon schema is up to date. Tables:",
    tables.rows.map((row) => row.table_name).join(", "),
  );
} catch (error) {
  console.error("Migration failed:", error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
